let debounce = function (fn, t) {
  let timerId = null;

  return function (...args) {
    if (timerId != null) {
      clearTimeout(timerId);
    }

    setTimeout(() => fn(...args), t);
  };
};
