import moment from "moment";
const currentDate = moment().format().slice(0, 7);

export const listDateArray = (
  accountCreatedDate,
  limit,
  subtractByNoOfMonths,
  currentMonth,
  options,
  listOrder
) => {
  const differenceMonth = moment(currentDate).diff(
    moment(accountCreatedDate),
    "months"
  );

  const dateArray = (
    subtractMonth,
    listOrder,
    subtractByNoOfMonths,
    currentMonth
  ) => {
    const endDate = moment()
      .subtract(subtractByNoOfMonths, "months")
      .format()
      .slice(0, 7);
    let totalMonths = [endDate];

    let count = 0; // 13

    if (
      currentMonth === false ||
      currentMonth === null ||
      currentMonth === undefined
    ) {
      while (count < subtractMonth - 1) {
        if (listOrder === "ascending") {
          let addMonths = moment(totalMonths[0])
            .subtract(1, "months")
            .format()
            .slice(0, 7);
          totalMonths.unshift(addMonths);
        } else {
          let addMonths = moment(totalMonths[count])
            .subtract(1, "months")
            .format()
            .slice(0, 7);
          totalMonths.push(addMonths);
        }
        count++;
      }
    } else {
      while (count < subtractMonth) {
        if (listOrder === "ascending") {
          let addMonths = moment(totalMonths[0])
            .subtract(1, "months")
            .format()
            .slice(0, 7);
          totalMonths.unshift(addMonths);
        } else {
          let addMonths = moment(totalMonths[count])
            .subtract(1, "months")
            .format()
            .slice(0, 7);
          totalMonths.push(addMonths);
        }

        count++;
      }
    }

    return totalMonths;
  };

  if (options === null && differenceMonth > 0) {
    if (differenceMonth < limit) {
      return dateArray(
        differenceMonth,
        listOrder,
        subtractByNoOfMonths,
        currentMonth
      );
    } else {
      return dateArray(limit, listOrder, subtractByNoOfMonths, currentMonth);
    }
  } else {
    return false;
  }
};

export const weeklistArray = (accountCreatedDate) => {
  const currentWeek = moment(currentDate).week();
  const weekAccountCreated = moment(accountCreatedDate).week();
  let count = weekAccountCreated;
  let week = [];

  while (count <= currentWeek) {
    week.push(count);
    count++;
  }
  return week;
};

export const totalDaily = (accountCreatedDate) => {
  let daily = [accountCreatedDate];
  let count = 0;
  while (moment(daily[count]) <= moment(currentDate)) {
    const dailyDate = moment(daily[count]).add(1, "day").format().slice(0, 10);
    daily.push(dailyDate);
    count++;
  }
  daily.pop();
  return daily;
};
