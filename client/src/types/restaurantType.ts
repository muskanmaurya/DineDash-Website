export type MenuItem={
    _id:string;
    name:string;
    description:string;
    price:number;
    image:string;
}


export type Restaurant={
    _id:string;
    user:string;
    restaurantName:string;
    city:string;
    country:string;
    deliveryTime:string;
    cuisines:string[];
    menus:MenuItem[];
    imageUrl:string;
}