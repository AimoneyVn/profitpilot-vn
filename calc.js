function calculate({price,cost,fee,voucher,ads,shipping,tax,transaction=0,orderFee=0,buyerShip=0}) {
 const money=[price,cost,voucher,ads,shipping,orderFee,buyerShip];
 if(money.some(x=>!Number.isSafeInteger(x)||x<0||x>1e9)||[fee,tax,transaction].some(x=>!Number.isFinite(x)||x<0||x>100||Math.abs(x*100-Math.round(x*100))>1e-8)||voucher>price) throw Error('Nhập số tiền nguyên từ 0 đến 1 tỷ và tỷ lệ tối đa 2 chữ số thập phân');
 const rate=Math.round(fee*100)+Math.round(tax*100)+Math.round(transaction*100), net=10000-rate;
 if(net<=0) throw Error('Tổng tỷ lệ phải dưới 100%');
 const revenue=price-voucher, fixed=cost+ads+shipping+orderFee+buyerShip*Math.round(transaction*100)/10000;
 const numerator=revenue*net-fixed*10000;
 return {revenue,profit:numerator/10000,breakEven:voucher+Math.ceil(fixed*10000/net)};
}
if(typeof module!=='undefined') module.exports=calculate;
