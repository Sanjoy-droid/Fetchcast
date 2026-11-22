import { useState, useEffect, useCallback } from "react";
import type { Coordinates } from "@/api/types";

interface GeolocationState {
  coordinates: Coordinates | null;
  error: string | null;
  isLoading: boolean;
}

const UNSUPPORTED_MESSAGE = "Geolocation is not supported by your browser";

const isGeolocationSupported = () =>
  typeof navigator !== "undefined" && "geolocation" in navigator;

export function useGeolocation() {
  const [locationData, setLocationData] = useState<GeolocationState>(() =>
    isGeolocationSupported()
      ? { coordinates: null, error: null, isLoading: true }
      : { coordinates: null, error: UNSUPPORTED_MESSAGE, isLoading: false },
  );

  // Only touches state inside async geolocation callbacks
  const requestPosition = useCallback(() => {
    if (!isGeolocationSupported()) return;

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocationData({
          coordinates: {
            lat: position.coords.latitude,
            lon: position.coords.longitude,
          },
          error: null,
          isLoading: false,
        });
      },
      (error) => {
        let errorMessage: string;

        switch (error.code) {
          case error.PERMISSION_DENIED:
            errorMessage =
              "Location permission denied. Please enable location access.";
            break;
          case error.POSITION_UNAVAILABLE:
            errorMessage = "Location information is unavailable.";
            break;
          case error.TIMEOUT:
            errorMessage = "Location request timed out.";
            break;
          default:
            errorMessage = "An unknown error occurred.";
        }

        setLocationData({
          coordinates: null,
          error: errorMessage,
          isLoading: false,
        });
      },
      {
        enableHighAccuracy: false,
        timeout: 15000,
        maximumAge: 600000,
      },
    );
  }, []);

  // Manual refresh (called from event handlers, so sync setState is fine)
  const getLocation = useCallback(() => {
    if (!isGeolocationSupported()) {
      setLocationData({
        coordinates: null,
        error: UNSUPPORTED_MESSAGE,
        isLoading: false,
      });
      return;
    }

    setLocationData((prev) => ({ ...prev, isLoading: true, error: null }));
    requestPosition();
  }, [requestPosition]);

  // Mount: initial state already handles loading/unsupported, no sync setState
  useEffect(() => {
    requestPosition();
  }, [requestPosition]);

  return {
    ...locationData,
    getLocation,
  };
}
