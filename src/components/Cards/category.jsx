function CategoryCard({ img, title }) {
  return (
    <div className="w-[200px] h-[180px] border rounded-2xl  flex items-center border-gray-500">
      <div className="m-auto text-center p-[20px]">
        <img
          src={img}
          alt={title}
          className="max-w-[100px] max-h-[100px] object-contain m-auto"
        />
        <h3 className="text-2xl">{title}</h3>
      </div>
    </div>
  );
}

export default CategoryCard;
