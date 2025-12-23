import React, { useEffect, useState } from "react";
import Button from "./Button";
import axios from "axios";
import { Skeleton } from "@/components/ui/skeleton";

const PageContent = () => {
  const [userData, setUserData] = useState([]);
  const [index, setIndex] = useState(1);
  const getData = async () => {
    const response = await axios.get(
      `https://picsum.photos/v2/list?page=${index}&limit=10`
    );
    setUserData(response.data);
    console.log(response.data);
  };

  useEffect(() => {
    getData();
  }, [index]);

  if (!userData.length) {
    return <Skeleton className="h-[300px] bg-slate-900 mx-20 rounded-lg" />;
  }
  return (
    <div>
      <div className="flex flex-wrap gap-4 justify-center items-center py-5">
        {userData.map((user) => {
          return (
            <div key={user.id} className="">
              <div className="h-55 overflow-hidden ">
                <img
                  className="h-45 rounded object-cover"
                  src={user.download_url}
                  alt=""
                />
                <h3>{user.author}</h3>
              </div>
            </div>
          );
        })}
      </div>

      <Button index={index} setIndex={setIndex} setUserData={setUserData} />
    </div>
  );
};

export default PageContent;
