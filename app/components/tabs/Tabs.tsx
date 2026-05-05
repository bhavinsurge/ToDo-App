import React, { useState } from 'react';
import "./tabs.css";
import { useDispatch, useSelector } from "react-redux";
import { setFilter } from "../../store/taskSlice";
import { RootState } from "../../store/index";

const Tabs = () => {
  const tabs = ["All", "Active", "Completed"];

  const dispatch = useDispatch();
  const selectedTab = useSelector((state: RootState) => state.tasks.filter);

  if (!dispatch || !selectedTab) {
    throw new Error("Failed to retrieve dispatch or selectedTab");
  }
  return (
    <div className="tabs_container">
      <ul className="tabs_list">
        {tabs.map((tab, index) => (
          <li
          key={index}
            className={selectedTab == tab ? `active` : ``}
            onClick={() => dispatch(setFilter(tab))}
          >
            {tab}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Tabs;
