type LoginButtonProps = {
  isLoggedIn: boolean;
  onToggle: () => void;
};

function LoginButton({ isLoggedIn, onToggle }: LoginButtonProps) {
  return (
    <button
      onClick={onToggle}
      className={`cursor-pointer rounded-lg px-5 py-2 font-medium text-white transition ${
        isLoggedIn
          ? "bg-red-600 hover:bg-red-700"
          : "bg-blue-600 hover:bg-blue-700"
      }`}
    >
      {isLoggedIn ? "Logout" : "Login"}
    </button>
  );
}

export default LoginButton;
