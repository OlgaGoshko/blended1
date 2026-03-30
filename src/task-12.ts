// Є функція sendDoneStatus:

// function sendDoneStatus(callback) {
//   callback("done");
// }

// Завдання:

// Типізуйте параметр callback, щоб це була функція, яка приймає
// рядок і повертав void.

type Callback = (message: string) => void;
function sendDoneStatus(callback: Callback): void {
  callback("done");
}
sendDoneStatus((msg) => {
  console.log(msg);
});
