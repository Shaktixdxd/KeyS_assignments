
// src/app/pipes/order-by.pipe.ts
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'orderBy', pure: true })
export class OrderByPipe implements PipeTransform {
  transform<T extends Record<string, any>>(
    arr: T[] | null | undefined,
    key: keyof T,
    desc = false
  ): T[] {
    if (!Array.isArray(arr) || !key) return arr || [];
    return [...arr].sort((a, b) => {
      const av = a[key], bv = b[key];

      // Normalize strings for case-insensitive sort
      const ax = typeof av === 'string' ? av.toLowerCase() : av;
      const bx = typeof bv === 'string' ? bv.toLowerCase() : bv;

      if (ax == null && bx == null) return 0;
      if (ax == null) return desc ? 1 : -1;
      if (bx == null) return desc ? -1 : 1;

      if (ax < bx) return desc ? 1 : -1;
      if (ax > bx) return desc ? -1 : 1;
      return 0;
    });
  }
}
