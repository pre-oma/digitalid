import React, { useState, useRef, useLayoutEffect } from "react";
import ReactDOMServer from "react-dom/server";
import { OrgChart } from "d3-org-chart";
import CustomNodeContent from "./customNodeContent";
import CustomExpandButton from "./customExpandButton";
import EmployeeDetailsCard from "./employeeDetailsCard";

const styles = {
  orgChart: {
    height: "calc(100vh - 110px)",
    backgroundColor: "#eaeaea",
  },
  loading: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "calc(100vh - 110px)",
    backgroundColor: "#eaeaea",
    color: "#666",
  },
};

const OrganizationalChart = (props) => {
  const d3Container = useRef(null);
  const chartRef = useRef(null);
  const [cardShow, setCardShow] = useState(false);
  const [employeeId, setEmployeeId] = useState("");

  const handleShow = () => setCardShow(true);
  const handleClose = () => setCardShow(false);

  useLayoutEffect(() => {
    // Only render if we have data
    if (!props.data || props.data.length === 0 || !d3Container.current) {
      return;
    }

    const toggleDetailsCard = (nodeId) => {
      handleShow();
      setEmployeeId(nodeId);
    };

    // Clear existing chart
    if (d3Container.current) {
      d3Container.current.innerHTML = "";
    }

    const chart = new OrgChart();
    chartRef.current = chart;

    chart
      .container(d3Container.current)
      .data(props.data)
      .nodeWidth((d) => 300)
      .nodeHeight((d) => 150)
      .compactMarginBetween((d) => 80)
      .onNodeClick((d) => {
        toggleDetailsCard(d);
      })
      .buttonContent((node, state) => {
        return ReactDOMServer.renderToStaticMarkup(
          <CustomExpandButton {...node.node} />
        );
      })
      .nodeContent((d) => {
        return ReactDOMServer.renderToStaticMarkup(
          <CustomNodeContent {...d} />
        );
      })
      .render();

    return () => {
      // Cleanup on unmount
      if (d3Container.current) {
        d3Container.current.innerHTML = "";
      }
    };
  }, [props.data]);

  if (!props.data || props.data.length === 0) {
    return (
      <div style={styles.loading}>
        Loading organization chart...
      </div>
    );
  }

  return (
    <div style={styles.orgChart} ref={d3Container}>
      {cardShow && (
        <EmployeeDetailsCard
          employees={props.data}
          employee={props.data.find((employee) => employee.id === employeeId)}
          handleClose={handleClose}
        />
      )}
    </div>
  );
};

export default OrganizationalChart;
