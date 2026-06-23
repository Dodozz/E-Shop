"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  getStoredOrderRecords,
  saveOrderRecords,
} from "@/services/orders";
import type { OrderRecord, OrderStatus } from "@/types/order";

export function useOrderRecords() {
  const [records, setRecords] = useState<OrderRecord[]>([]);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    let isMounted = true;

    queueMicrotask(() => {
      if (!isMounted) {
        return;
      }

      setRecords(getStoredOrderRecords());
      setIsHydrated(true);
    });

    return () => {
      isMounted = false;
    };
  }, []);

  const updateStatus = useCallback((orderId: string, status: OrderStatus) => {
    setRecords((currentRecords) => {
      const updatedRecords = currentRecords.map((record) =>
        record.order.id === orderId
          ? {
              ...record,
              order: {
                ...record.order,
                status,
              },
            }
          : record,
      );

      saveOrderRecords(updatedRecords);
      return updatedRecords;
    });
  }, []);

  const sortedRecords = useMemo(
    () =>
      [...records].sort(
        (first, second) =>
          new Date(second.order.createdAt).getTime() -
          new Date(first.order.createdAt).getTime(),
      ),
    [records],
  );

  return {
    records: sortedRecords,
    isHydrated,
    updateStatus,
  };
}
