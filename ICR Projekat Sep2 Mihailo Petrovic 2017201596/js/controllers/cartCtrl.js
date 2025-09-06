
(function(){
  'use strict';

  angular.module('app')
    .controller('CartCtrl', CartCtrl);

  CartCtrl.$inject = ['CartService', '$state'];
  function CartCtrl(CartService, $state) {
    var vm = this;
    vm.items = CartService.getItems();          // live array
    vm.total = CartService.total;               // function ref
    vm.update = function (i) { CartService.updateQty(i.id, i.qty); };
    vm.remove = function (id) { CartService.remove(id); };
    vm.checkout = function () { $state.go('checkout'); };
  }
})();
