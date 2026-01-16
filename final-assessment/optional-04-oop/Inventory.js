/**
 * TODO
 * Selesaikan kode pembuatan class Inventory dengan ketentuan:
 * - Memiliki properti `items` untuk menampung daftar item dalam bentuk array.
 * - Memiliki method `addItem` untuk menambahkan item ke properti `items`.
 * - Memiliki method `removeItem` untuk menghapus item berdasarkan `id`.
 * - Memiliki method `listItems` untuk mengembalikan string yang merupakan informasi detail barang (dipanggil dari fungs `item.displayDetails()`).
 */
import Item from './Item.js';

class Inventory {
    constructor() {
    this.items = [];
  }

  addItem(id, name, quantity) {
    const item = new Item(id, name, quantity);
    this.items.push(item);
  }

  removeItem(id) {
    this.items = this.items.filter((item) => item.id !== id);
  }

  getItems() {
    return this.items;
  }

  updateItem(id, name, quantity) {
    const item = this.items.find((item) => item.id === id);

    if (!item) {
      return null;
    }

    item.update(name, quantity);
    return item;
  }
}


// Jangan hapus kode di bawah ini!
export default Inventory;
