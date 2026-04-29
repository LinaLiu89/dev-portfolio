const Tag = ({ name }) => {
  return (
    <span
      className="rounded-full bg-gray-100 border border-gray-200 px-3 py-1 text-sm font-medium text-gray-700"
    >
      {name}
    </span>
  );
};

export default Tag;
