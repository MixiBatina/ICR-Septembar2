(function(){
  'use strict';

  angular.module('app')
    .factory('ProductService', ProductService);

  ProductService.$inject = ['$http', '$q'];
  function ProductService($http, $q){
    var cache = null;

    function mapItem(item){
      return {
        id: item.id,
        name: item.name,
        price: +item.price || 0,
        description: item.description || item.desc || '',
        image: item.image || item.img || 'img/placeholder.png',
        category: item.category || 'Clothing',
        sizes: item.sizes || [],
        colors: item.colors || [],
        stock: item.stock || 0,
        reviews: item.reviews || []
      };
    }

    function loadAll(){
      if (cache) return $q.resolve(cache);
      return $http.get('data/mock.json', { cache: true }).then(function(res){
        var list = Array.isArray(res.data) ? res.data : [];
        cache = list.map(mapItem);
        return cache;
      }).catch(function(){

        cache = [
          { id: 101, name: 'Classic White T-Shirt', price: 14.99, description: '100% cotton crew neck tee with a soft hand-feel.', image: 'img/placeholder.png' },
          { id: 102, name: 'Black Slim Jeans',      price: 49.90, description: 'Stretch denim with a slim, tapered fit.',        image: 'img/placeholder.png' },
          { id: 103, name: 'Oxford Button-Down',    price: 39.00, description: 'Crisp cotton oxford with button-down collar.',   image: 'img/placeholder.png' }
        ].map(mapItem);
        return cache;
      });
    }

    return {
      getAll: function(){ return loadAll(); },
      get: function(id){
        return loadAll().then(function(list){
          return list.find(function(p){ return p.id == id; }) || null;
        });
      }
    };
  }
})();
