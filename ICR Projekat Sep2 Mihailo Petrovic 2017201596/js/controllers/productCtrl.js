(function(){
  'use strict';
  angular.module('app').controller('ProductCtrl', ProductCtrl);

  ProductCtrl.$inject = ['$stateParams','ProductService','CartService','AuthService'];
  function ProductCtrl($stateParams, ProductService, CartService, AuthService) {
    var vm = this;
    vm.loading = true;
    vm.error   = '';
    vm.product = null;

    var id = $stateParams.id;
    ProductService.get(id).then(function(p){
      vm.product = p;
      vm.loading = false;
      if (!p) vm.error = 'Product not found.';
    }).catch(function(){
      vm.error = 'Product not found.';
      vm.loading = false;
    });

    vm.addToCart = function(){
      if (!vm.product || vm.product.id == null) {
        alert('Select a product first.');
        return;
      }
      CartService.add(vm.product, 1);
    };

    vm.reviewText = '';
    vm.leaveReview = function (form) {
      if (!form || !form.$valid) return;
      if (!AuthService.isLoggedIn()) { alert('Please login to leave review'); return; }
      vm.product.reviews = vm.product.reviews || [];
      vm.product.reviews.push({
        user: (AuthService.getCurrent() && AuthService.getCurrent().fullName) || 'Anonymous',
        text: vm.reviewText,
        date: new Date()
      });
      vm.reviewText = '';
      if (form) form.$setPristine();
    };
  }
})();