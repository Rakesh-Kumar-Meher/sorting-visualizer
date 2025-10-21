const express = require('express');
const router = express.Router();

const { bubbleSort, selectionSort, insertionSort, mergeSort, quickSort } = require('../sortingAlgorithms');

router.post('/sort', (req, res) => {
  const { array, algorithm } = req.body;

  if (!array || !algorithm) {
    return res.status(400).json({ error: 'Array and algorithm are required.' });
  }

  let steps = [];

  switch (algorithm) {
    case 'bubble':
      steps = bubbleSort([...array]);
      break;
    case 'selection':
      steps = selectionSort([...array]);
      break;
    case 'insertion':
      steps = insertionSort([...array]);
      break;
    case 'merge':
      steps = mergeSort([...array]);
      break;
    case 'quick':
      steps = quickSort([...array]);
      break;
    default:
      return res.status(400).json({ error: 'Invalid sorting algorithm.' });
  }

  res.json({ steps });
});

module.exports = router;
