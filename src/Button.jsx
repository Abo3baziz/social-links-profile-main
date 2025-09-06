function Button({ text }) {
  return (
    <button className="bg-(--grey-700) rounded-[7px] py-2 font-medium">
      <a href="#">{text}</a>
    </button>
  );
}

export default Button;
