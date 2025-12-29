
// Question
You might know some pretty large perfect
squares. But what about the NEXT one?

Complete the findNextSquare method that
finds the next integral perfect square after
the one passed as a parameter. Recall that an
integral perfect square is an integer n such
that sqrt(n) is also an integer.

{If the argument is itself not a perfect square
then return either -1 or an empty value like
None or null, depending on your language.
You may assume the argument is non-negative.}



//Solution 

function findNextSquare(sq) {
  const root = Math.sqrt(sq);

  // If root is not a whole number, sq is NOT a perfect square
  if (!Number.isInteger(root)) {
    return -1;
  }

  // Next perfect square is (root + 1)²
  const nextRoot = root + 1;
  return nextRoot * nextRoot;
}