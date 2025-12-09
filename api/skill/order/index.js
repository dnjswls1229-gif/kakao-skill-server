export default function handler(req, res) {
  const { orderNumber } = req.body.action.params;

  const responseBody = {
    version: "2.0",
    template: {
      outputs: [
        {
          simpleText: {
            text: `주문번호 ${orderNumber} 확인 완료!\n이제 회수 주소를 입력해주세요.`
          }
        }
      ]
    }
  };

  res.status(200).json(responseBody);
}
