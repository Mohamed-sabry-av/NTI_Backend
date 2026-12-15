function getStudent() {
  return new Promise((resolve) => {
    setTimeout(() => resolve("Ali", 2000));
  });
}

async function run() {
  const a = getStudent();
  console.log("without await", a);

  const b = await getStudent();
  console.log("with await", b);
}

run();
