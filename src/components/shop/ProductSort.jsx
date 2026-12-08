import React from 'react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export default function ProductSort({ value, onChange }) {
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger aria-label="Sort products" className="shop-sort-trigger">
        <SelectValue />
      </SelectTrigger>
      <SelectContent mobileDrawer={false} align="end" collisionPadding={12}>
        <SelectItem value="featured">Featured</SelectItem>
        <SelectItem value="ascending">Price: low to high</SelectItem>
        <SelectItem value="descending">Price: high to low</SelectItem>
      </SelectContent>
    </Select>
  );
}
