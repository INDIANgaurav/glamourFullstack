import React, { useState } from "react";
import GeneralTab from "./GeneralTab";
import PeopleTab from "./PeopleTab";
import TasksTab from "./TasksTab";
import { Tabs } from "antd";

const AddProject = () => {
  const [activeTab, setActiveTab] = useState("general");
  const AddProjectTabs = [
    {
      label: "General",
      key: "general",

      children: (
        <GeneralTab
        //   leaveTypes={leaveTypes}
        //   leaveBalance={leaveBalance}
        //   getLeaveBalance={getLeaveBalance}
        //   fetchLeaves={fetchLeaves}
        //   fetchAllLeaves={fetchAllLeaves}
        />
      ),
    },
    {
      label: "People",
      key: "people",
      children: <PeopleTab />,
    },

    {
      label: "Tasks",
      key: "tasks",
      children: <TasksTab />,
    },
  ];
  return <div>
       <Tabs
            key="addProjectTab"
            items={AddProjectTabs}
            type="line"
            size="small"
            activeKey={activeTab}
            onChange={(key) => {
              setActiveTab(key);
            }}
          />
  </div>;
};

export default AddProject;
