const FooterList = ({ heading, items = [] }) => {
  return (
    <div className="flex flex-col gap-4">
      <h4 className="text-[16px] font-semibold leading-[100%] text-[#000000]">
        {heading}
      </h4>

      <div className="flex flex-col gap-3">
        {items.map((item) => (
          <a
            key={item.label}
            href={item.href}
            className="text-[14px] font-normal leading-[150%] text-[#000000]"
          >
            {item.label}
          </a>
        ))}
      </div>
    </div>
  );
};

export default FooterList;
