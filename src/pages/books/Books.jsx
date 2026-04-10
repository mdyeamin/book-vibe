import React, { useContext } from "react";
import { BookContext } from "../../context/BookProvider";
import { Tab, TabList, TabPanel, Tabs } from "react-tabs";
import "react-tabs/style/react-tabs.css";
import ReadList from "../../components/ReadList/ReadList";
import WishList from "../../components/WishList/WishList";
const Books = () => {
  const { makeAsRead, makeWishlist } = useContext(BookContext);
  return (
    <div className="my-5">
      <Tabs>
        <TabList>
          <Tab>Title 1</Tab>
          <Tab>Title 2</Tab>
        </TabList>

        <TabPanel>
          <ReadList />
        </TabPanel>
        <TabPanel>
          <WishList />
        </TabPanel>
      </Tabs>
    </div>
  );
};

export default Books;
