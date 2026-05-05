import React, { useEffect } from "react";
import "./alert.css";
import { useDispatch, useSelector } from "react-redux";
import CheckIcon from "../icons/CheckIcon";
import { setMessage, setVisible } from "../../store/alertSlice"
import { RootState } from "../../store/index"

const Alert = () => {
  const message = useSelector((state:RootState) => state.alert.message);
  const isVisible = useSelector((state:RootState) => state.alert.isVisible);
  const dispatch = useDispatch();

  useEffect(() => {
    if (isVisible) {
      const timeOutId = setTimeout(() => {
        dispatch(setMessage(null));
        dispatch(setVisible(false));
      }, 5000);

      return () => clearTimeout(timeOutId);
    }
  }, [isVisible, dispatch]);

  return isVisible && message ? (
    <div className="alert alert_container">
      <CheckIcon checked={true} /> {message}
    </div>
  ) : null;
};

export default Alert;