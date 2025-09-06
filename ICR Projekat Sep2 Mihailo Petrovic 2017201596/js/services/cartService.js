(function(){
  'use strict';

  angular.module('app')
    .factory('CartService', CartService);

  CartService.$inject = ['$window'];
  function CartService($window){
    var KEY = 'cart_items';

    var items = JSON.parse($window.localStorage.getItem(KEY) || '[]');

    function save(){ $window.localStorage.setItem(KEY, JSON.stringify(items)); }
    function idxById(id){ return items.findIndex(function(i){ return i.id === id; }); }
    function coerceQty(q){
      q = parseInt(q, 10);
      if (!isFinite(q) || q < 1) q = 1;
      if (q > 99) q = 99;
      return q;
    }

    return {
      add: function(product, qty){
        if (!product || product.id == null) { console.warn('Invalid product for add', product); return; }
        qty = coerceQty(qty || 1);
        var i = idxById(product.id);
        if (i > -1){
          items[i].qty = coerceQty((items[i].qty || 1) + qty);
        } else {

          items.push({
            id: product.id,
            name: product.name,
            price: product.price,
            qty: qty
          });
        }
        save();
      },

      remove: function(id){
        var i = idxById(id);
        if (i > -1){ items.splice(i, 1); save(); }
      },

      updateQty: function(id, qty){
        var i = idxById(id);
        if (i > -1){ items[i].qty = coerceQty(qty); save(); }
      },

      getItems: function(){ return items; },        // returns the same array ref
      clear: function(){ items.length = 0; save(); },

      count: function(){
        return items.reduce(function(sum, i){ return sum + (i.qty || 0); }, 0);
      },
      total: function(){
        return items.reduce(function(sum, i){ return sum + i.price * i.qty; }, 0);
      }
    };
  }
})();
