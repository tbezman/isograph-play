"use client";

import "./globals.css";
import { PropsWithChildren } from "react";

import {
  createIsographEnvironment,
  createIsographStore,
  IsographEnvironmentProvider,
  type IsographOperation,
  type IsographPersistedOperation,
} from "@isograph/react";
import type { AppProps } from "next/app";
import { Suspense, useMemo } from "react";

function makeNetworkRequest<T>(
  operation: IsographOperation | IsographPersistedOperation,
  variables: unknown
): Promise<T> {
  if (operation.kind !== "Operation") {
    throw new Error("Persisted operations not supported.");
  }

  const promise = fetch("http://localhost:3000/api/graphql", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ query: operation.text, variables }),
  }).then(async (response) => {
    const json = await response.json();

    if (response.ok) {
      /**
       * Enforce that the network response follows the specification:: {@link https://spec.graphql.org/draft/#sec-Errors}.
       */
      if (Object.hasOwn(json, "errors")) {
        if (!Array.isArray(json.errors) || json.errors.length === 0) {
          throw new Error("GraphQLSpecificationViolationError", {
            cause: json,
          });
        }
        throw new Error("GraphQLError", {
          cause: json.errors,
        });
      }
      return json;
    }
    throw new Error("NetworkError", {
      cause: json,
    });
  });
  return promise;
}

export default function RootLayout({ children }: PropsWithChildren) {
  const environment = useMemo(
    () =>
      createIsographEnvironment(
        createIsographStore(),
        makeNetworkRequest,
        // Optional missing field handler
        null,
        // Optional logger
        console.log
      ),
    []
  );

  return (
    <IsographEnvironmentProvider environment={environment}>
      <Suspense fallback="loading">
        <html lang="en">
          <body>{children}</body>
        </html>
      </Suspense>
    </IsographEnvironmentProvider>
  );
}
