
import { TrialTask } from './types';

export const TRIALS: TrialTask[] = [
  {
    id: 2, type: 'DAILY', objectCount: 5, dimensionCount: 3,
    instruction: "假设你家里的垃圾袋用完了，你需要买一包新的。你希望这款垃圾袋带有方便拎走的抽绳封口、颜色是低调的黑色，且每包的数量要在150只以上。",
    reminder: "抽绳，黑色，>150只。",
    products: [
      { id: 'd2_0', name: '加厚垃圾袋 A', price: 9.9, rating: 4.0, imageUrl: 'https://images.pexels.com/photos/3962260/pexels-photo-3962260.jpeg', summary: '常规平口型。', attributes: [{ label: '封口', value: '平口' }, { label: '颜色', value: '黑色' }, { label: '数量', value: '150只' }] },
      { id: 'd2_1', name: '加厚垃圾袋 B', price: 15.0, rating: 4.4, imageUrl: 'https://images.pexels.com/photos/3962260/pexels-photo-3962260.jpeg', summary: '色彩斑斓。', attributes: [{ label: '封口', value: '抽绳' }, { label: '颜色', value: '黑色' }, { label: '数量', value: '120只' }] },
      { id: 'd2_2', name: '加厚垃圾袋 C', price: 12.9, rating: 4.5, imageUrl: 'https://images.pexels.com/photos/3962260/pexels-photo-3962260.jpeg', summary: '承重力强，不脏手。', attributes: [{ label: '封口', value: '抽绳' }, { label: '颜色', value: '黑色' }, { label: '数量', value: '100只' }] },
      { id: 'd2_3', name: '加厚垃圾袋 D', price: 18.0, rating: 4.2, imageUrl: 'https://images.pexels.com/photos/3962260/pexels-photo-3962260.jpeg', summary: '商用超大号。', attributes: [{ label: '封口', value: '背心式' }, { label: '颜色', value: '黑色' }, { label: '数量', value: '160只' }] },
      { id: 'd2_4', name: '加厚垃圾袋 E', price: 11.5, rating: 4.1, imageUrl: 'https://images.pexels.com/photos/3962260/pexels-photo-3962260.jpeg', summary: '环保材质。', attributes: [{ label: '封口', value: '抽绳' }, { label: '颜色', value: '黑色' }, { label: '数量', value: '150只' }] }
    ]
  }
];
