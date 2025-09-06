(function () {
  'use strict';

  angular
    .module('app')
    .controller('MainCtrl', MainCtrl)
    .controller('AgentChatCtrl', AgentChatCtrl);
  MainCtrl.$inject = ['AuthService', '$uibModal', '$state', 'CartService', '$timeout'];
  function MainCtrl(AuthService, $uibModal, $state, CartService, $timeout) { // ⬅ and here
    var vm = this;
    vm.isLoggedIn = AuthService.isLoggedIn;
    vm.currentUser = AuthService.getCurrent;
    vm.cartCount = CartService.count; 
    vm.cartCount = (CartService && CartService.count) ? CartService.count : function () { return 0; };
    vm.logout = function () { AuthService.logout(); $state.go('home'); };
    vm.openChat = function ($event) {
      if ($event) { $event.preventDefault(); $event.stopPropagation(); }
      if (document.activeElement && document.activeElement.blur) document.activeElement.blur();

      var modalInstance = $uibModal.open({
        templateUrl: 'templates/agent-chat.html',
        controller: 'AgentChatCtrl',
        controllerAs: 'chat',
        size: 'md',
        backdrop: 'static', 
        keyboard: true,
        appendTo: angular.element(document.body)
      });

 modalInstance.result.then(angular.noop, angular.noop);

      modalInstance.opened.then(function () {
        setTimeout(function () {
          var input = document.getElementById('agent-input');
          if (input) input.focus();
        }, 0);
      });
    };
  }

  AgentChatCtrl.$inject = ['$uibModalInstance'];
  function AgentChatCtrl($uibModalInstance) {
    var chat = this;
    chat.messages = [
      { from: 'agent', text: 'Hello! How can I assist you today?' },
      { from: 'agent', text: 'Feel free to browse our products or ask for help.' }
    ];
    chat.userInput = '';
    chat.send = function (form) {
      if (form.$valid) {
        chat.messages.push({ from: 'user', text: chat.userInput });
        chat.messages.push({ from: 'agent', text: 'You said: ' + chat.userInput });
        chat.userInput = '';
        form.$setPristine();
      }
    };
    chat.close = function () { $uibModalInstance.dismiss(); };
  }
})();
