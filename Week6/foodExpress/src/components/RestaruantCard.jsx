import Picture from "./Picture";

const RestaurantCard = ({ resdata }) => {
  const { 
    name, 
    cuisines = [], 
    avgRating, 
    deliveryTime,
    picture,
    colour,
    costForTwo, 
    areaName,
    offer
  } = resdata?.info || {};

  return (
    <div className="w-full rounded-lg cursor-pointer">
      {/* Image with discount banner */}
      <div className="relative">
        <Picture emoji={picture} colour={colour} label={name} className="w-full h-[160px] rounded-xl text-7xl" />
        {offer && (
          <span className="absolute bottom-2 left-2 bg-gray-900 text-white text-xs font-semibold px-2 py-1 rounded-md">
            {offer}
          </span>
        )}
      </div>

      {/* Restaurant details */}
      <div className="px-1 py-3">
        <h3 className="font-bold text-lg truncate">{name}</h3>
        <div className="flex items-center mt-1">
          <span className="text-white bg-green-600 rounded-full p-1 flex items-center justify-center w-5 h-5 text-xs mr-1">
            ★
          </span>
          <span className="font-bold">{avgRating}</span>
          <span className="mx-1">•</span>
          <span>{deliveryTime} mins</span>
          <span className="mx-1">•</span>
          <span>₹{costForTwo} for two</span>
        </div>
        <p className="text-gray-500 text-sm mt-2 truncate">
          {cuisines.join(", ")}
        </p>
        <p className="text-gray-500 text-xs mt-1">{areaName}</p>
      </div>
    </div>
  );
};

// Higher Order Component for promoted restaurants
export const withPromotedLabel = (RestaurantCard) => {
  return (props) => {
    return (
      <div className="relative">
        <div className="absolute top-2 left-2 bg-black text-white text-xs font-bold px-2 py-1 rounded z-10">
          Promoted
        </div>
        <RestaurantCard {...props} />
      </div>
    );
  };
};

export default RestaurantCard;