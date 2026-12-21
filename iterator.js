// const createIterator = (array) => {
//   return {
//     array: [...array],
//     index: 0,

//     next: function () {
//       return this.index < this.array.length
//         ? { value: this.array[this.index++], index: this.index }
//         : { value: undefined, index: this.index };
//     },
//   };
// };

const createIterator = (array) => {
  let index = 0;
  const items = [...array];

  return {
    next() {
      if (index < items.length) {
        return {
          value: items[index++],
          done: false,
        };
      }

      return {
        value: undefined,
        done: true,
      };
    },
  };
};
