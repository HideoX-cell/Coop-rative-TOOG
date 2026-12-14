/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type ProductCategory = 'Mobilier' | 'Arts de la table' | 'Sculpture & Décor';

export interface CraftProduct {
  id: string;
  title: string;
  category: ProductCategory;
  woodEssence: string;
  price?: string;
  finish: string;
  description: string;
  craftNote: string;
  imageUrl: string;
  isCustom?: boolean;
}

export interface WoodEssenceInfo {
  id: string;
  name: string;
  origin: string;
  tone: string;
  swatchColor: string;
  characteristics: string;
  idealUses: string;
}