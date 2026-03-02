import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: [
    { id: 1, name: 'Monstera', price: 15, category: 'Large', thumbnail: '/images/monstera.jpg' },
    { id: 2, name: 'Snake Plant', price: 12, category: 'Easy Care', thumbnail: '/images/snake.jpg' },
    { id: 3, name: 'Fiddle Leaf Fig', price: 25, category: 'Large', thumbnail: '/images/fiddle.jpg' },
    { id: 4, name: 'Succulent', price: 5, category: 'Small', thumbnail: '/images/succulent.jpg' },
    { id: 5, name: 'Peace Lily', price: 18, category: 'Easy Care', thumbnail: '/images/peace.jpg' },
    { id: 6, name: 'Cactus', price: 7, category: 'Small', thumbnail: '/images/cactus.jpg' },
  ],
};

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {},
});

export default productsSlice.reducer;