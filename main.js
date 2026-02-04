// ==UserScript==
// @name            Occupancy FLEP recolor
// @name:fr         Recoloration Occupancy FLEP
// @namespace       https://hotwraith.github.io/
// @version         2025-09-19
// @description     Recolors the Occupancy FLEP website with colours more distinguishable
// @description:fr  Change certaines couleurs du site Occupancy FLEP par d'autres plus facilement distinguables
// @description:de  Shit I should've listened to my german teachers
// @author          Maerwan
// @match           *://occupancy.flep.ch/*
// @icon            https://cs-214.epfl.ch/favicon.png
// @run-at          document-end
// ==/UserScript==


function GM_addStyle(cssStr) {
    var D = document;
    var newNode = D.createElement ('style');
    newNode.textContent = cssStr;

    var targ = D.getElementsByTagName ('head')[0] || D.body || D.documentElement;
    targ.appendChild (newNode);
}



(function () {
  'use strict';

  const style = document.createElement('style');
  style.textContent = `
    .bg-\\[\\#5B248F\\] {
      background-color: rgb(91 36 143) !important;
    }
    .bg-\\[\\#8e0000\\] {
      background-color: rgb(0 255 251) !important;
    }
    .bg-\\[\\#b51f1f\\] {
      background-color: rgb(255 84 0) !important;
    }
    .bg-\\[\\#ff0000\\] {
      background-color: rgb(255 0 0) !important;
    }

    .border-\\[\\#5B248F\\] {
      border-color: rgb(91 36 143) !important;
    }
    .border-\\[\\#8e0000\\] {
      border-color: rgb(0 255 251) !important;
    }
    .border-\\[\\#b51f1f\\] {
      border-color: rgb(255 84 0) !important;
    }
    .border-\\[\\#f00\\],
    .border-\\[\\#ff0000\\] {
      border-color: rgb(255 0 0) !important;
    }
  `;

  document.head.appendChild(style);
})();