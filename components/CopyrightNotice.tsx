"use client";

import { useSyncExternalStore } from "react";

const FIRST_YEAR = 2026;
const SERVER_SNAPSHOT = `Copyright © ${FIRST_YEAR} Sternbild Organization, Inc.`;

const subscribe = () => () => {};

function getServerSnapshot() {
  return SERVER_SNAPSHOT;
}

function getClientSnapshot() {
  const year = new Date().getFullYear();
  const years = year > FIRST_YEAR ? `${FIRST_YEAR}\u2013${year}` : String(FIRST_YEAR);
  return `Copyright © ${years} Sternbild Organization, Inc.`;
}

/** Sternbild copyright notice with a live year range starting in 2026. */
export function CopyrightNotice() {
  return useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot);
}
