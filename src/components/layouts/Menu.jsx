export const Menu = ({className }) => {
  return (
<> 

<ul className={`flex items-center font-medium text-black  gap-x-5 ${className}`}>
    <li className=" hover:text-red-600 hover:scale-110 duration-500">Home</li>
    <li className=" hover:text-red-600 hover:scale-110 duration-500">Services</li>
    <li className=" hover:text-red-600 hover:scale-110 duration-500">About Us</li>
    <li className=" hover:text-red-600 hover:scale-110 duration-500">Contact Us</li>
</ul>
</>
  );
};
