import React from 'react'
import { PayPalButtons,PayPalScriptProvider } from '@paypal/react-paypal-js'

const PayPalButton = ({amount,onSuccess,onError}) => {
  return <PayPalScriptProvider options={{"client-id":"AUA_Csb8ZEfpKWFeFHsEZJuxTXs98w_i5qcoSAkIRxujW0qYX0aUJESQQmptq1nZ1e3p74Lj2yF-8PIE" }}>
  
  <PayPalButtons style={{layout:"vertical"}}
  createOrder={(data,actions)=>{
    return actions.order.create({
        purchase_units:[{amount:{value:parseFloat(amount).toFixed(2)}}],
    })
  }}

   onApprove={(data,actions)=>{
    return actions.order.capture().then(onSuccess)
   }}

   onError={onError}

  />


  </PayPalScriptProvider>
    
}

export default PayPalButton
