import React, { useEffect } from "react";
import cx from "classnames";
// import { useReactNavigator } from "../../util";
import { ArrowLeftLineIcon } from "../../assets/svgComponent/index";
import { useReactNavigator } from "../../util";


export default function AccountCreationCardTitleInfo(props) {
  const { navigate, goBack, replace } = useReactNavigator();
  // const dispatch = useDispatch()

  const {
    title = "",
    onBackPress = () => goBack(),
    description,
    imageIcon = "",
    className = "",
    titleClassName = "",
    noBackButton = false,
  } = props;
  // useEffect(() => {
  //   return scrollToTop();
  // });
  const renderDescription = () => {
    if (typeof description === "object") {
      return description?.map((data) => <p className="text-gray">{data}</p>);
    } else {
      return <p className="text-gray">{description}</p>;
    }
  };
  return (
    <div className={cx("acc-creation-title-info", className, { noBackButton })}>
      <h2 className={cx("text-dark-blue", titleClassName)}>
        {!noBackButton && (
          <button
            className="back-link"
            onClick={() => {
              // dispatch(resetError())
              onBackPress();
              // scrollToTop();
            }}
          >
            <ArrowLeftLineIcon />
          </button>
        )}
        {title}
      </h2>
      {imageIcon && <img src={imageIcon} />}
      {description && renderDescription()}
    </div>
  );
}
