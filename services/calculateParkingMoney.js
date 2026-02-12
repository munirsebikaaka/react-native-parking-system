export const countMoneyPaidHandler = (
  dayPayments,
  nightPayment,
  parkingTime,
  setParkingFee,
  setTotalAmount,
) => {
  const startDate = new Date(parkingTime);
  const currentDate = new Date();

  const hoursPassed = Math.ceil((currentDate - startDate) / (1000 * 60 * 60));

  const startHour = startDate.getHours();
  let parkingCost = 0;

  if (startHour >= 6 && startHour < 18) {
    const timeBeforeNight = 18 - startHour;
    if (hoursPassed > timeBeforeNight) {
      const dayHours = timeBeforeNight;
      const nightHours = hoursPassed - dayHours;

      const dayCost = dayHours * dayPayments;
      const nightCost = nightHours * nightPayment;

      parkingCost = dayCost + nightCost;
    } else {
      parkingCost = hoursPassed * dayPayments;
      console.log(parkingCost);
    }
  } else {
    let timeBeforeDay;
    if (startHour >= 18) {
      timeBeforeDay = 24 - startHour + 6;
    } else {
      timeBeforeDay = 6 - startHour;
    }

    if (hoursPassed > timeBeforeDay) {
      const nightHours = timeBeforeDay;
      const dayHours = hoursPassed - nightHours;

      const nightCost = nightHours * nightPayment;
      const dayCost = dayHours * dayPayments;

      parkingCost = nightCost + dayCost;
    } else {
      parkingCost = hoursPassed * nightPayment;
    }
  }

  setParkingFee(`${parkingCost.toFixed(0)}`);
  setTotalAmount((amount) => [...amount, parkingCost]);
};
