const fs = require('fs');

const filePath = 'c:\\\\Users\\\\dipak\\\\OneDrive\\\\Documents\\\\GitHub\\\\IRA-Jewels-B2B\\\\src\\\\app\\\\apply\\\\TradeApplicationForm.tsx';

let content = fs.readFileSync(filePath, 'utf8');

// 1. Update validateStep
const oldValidateStep = `    if (currentStep === 1) {
      if (!formData.legalBusinessName.trim()) {
        newErrors.legalBusinessName = 'Legal business name is required'
        isValid = false
      }
      if (!formData.country.trim()) {
        newErrors.country = 'Country is required'
        isValid = false
      }
      if (!formData.zone.trim()) {
        newErrors.zone = 'Zone is required'
        isValid = false
      }
    } else if (currentStep === 2) {
      if (!formData.ownerName.trim()) {
        newErrors.ownerName = 'Owner name is required'
        isValid = false
      }
      if (!formData.mobile.trim()) {
        newErrors.mobile = 'Mobile number is required'
        isValid = false
      }
      if (!formData.email.trim()) {
        newErrors.email = 'Email address is required'
        isValid = false
      } else if (!/^\\S+@\\S+\\.\\S+$/.test(formData.email)) {
        newErrors.email = 'Please enter a valid email address'
        isValid = false
      }
    } else if (currentStep === 4) {`;

const newValidateStep = `    if (currentStep === 1) {
      if (!formData.legalBusinessName.trim()) {
        newErrors.legalBusinessName = 'Legal business name is required'
        isValid = false
      }
      if (!formData.tradingName.trim()) {
        newErrors.tradingName = 'Trading name is required'
        isValid = false
      }
      if (!formData.businessType.trim()) {
        newErrors.businessType = 'Business type is required'
        isValid = false
      }
      if (!formData.gstNumber.trim()) {
        newErrors.gstNumber = 'GST number is required'
        isValid = false
      }
      if (!formData.panNumber.trim()) {
        newErrors.panNumber = 'PAN number is required'
        isValid = false
      }
      if (!formData.address.trim()) {
        newErrors.address = 'Business address is required'
        isValid = false
      }
      if (!formData.city.trim()) {
        newErrors.city = 'City is required'
        isValid = false
      }
      if (!formData.state.trim()) {
        newErrors.state = 'State is required'
        isValid = false
      }
      if (!formData.country.trim()) {
        newErrors.country = 'Country is required'
        isValid = false
      }
      if (!formData.zone.trim()) {
        newErrors.zone = 'Zone is required'
        isValid = false
      }
    } else if (currentStep === 2) {
      if (!formData.ownerName.trim()) {
        newErrors.ownerName = 'Owner name is required'
        isValid = false
      }
      if (!formData.mobile.trim()) {
        newErrors.mobile = 'Mobile number is required'
        isValid = false
      }
      if (!formData.email.trim()) {
        newErrors.email = 'Email address is required'
        isValid = false
      } else if (!/^\\S+@\\S+\\.\\S+$/.test(formData.email)) {
        newErrors.email = 'Please enter a valid email address'
        isValid = false
      }
      if (!formData.whatsapp.trim()) {
        newErrors.whatsapp = 'WhatsApp number is required'
        isValid = false
      }
    } else if (currentStep === 3) {
      if (formData.buyerType.length === 0) {
        newErrors.buyerType = 'Please select at least one buyer type'
        isValid = false
      }
      if (formData.categoriesRequired.length === 0) {
        newErrors.categoriesRequired = 'Please select at least one product category'
        isValid = false
      }
      if (!formData.monthlyPurchaseValue) {
        newErrors.monthlyPurchaseValue = 'Please select an approximate monthly purchase value'
        isValid = false
      }
    } else if (currentStep === 4) {`;

content = content.replace(oldValidateStep, newValidateStep);

// 2. Update handleCheckboxChange to clear errors
const oldCheckbox = `      return { ...prev, [group]: updated }
    })
  }`;
const newCheckbox = `      return { ...prev, [group]: updated }
    })
    if (errors[group]) setErrors(prev => ({ ...prev, [group]: '' }))
  }`;

content = content.replace(oldCheckbox, newCheckbox);

// 3. Update Step 1 Inputs
const oldStep1 = `              {renderInput('Trading Name', 'tradingName')}
              
              <div className="mb-5">
                <label className="block text-[11px] uppercase tracking-[0.08em] text-ira-teal mb-2">Business Type</label>
                <select
                  name="businessType"
                  value={formData.businessType}
                  onChange={handleChange}
                  className="w-full bg-ira-ivory/50 border border-ira-border px-4 py-3 text-[14px] text-ira-teal focus:outline-none focus:border-ira-teal transition-colors"
                >
                  <option value="">Select Type...</option>
                  {BUSINESS_TYPES.map(type => <option key={type} value={type}>{type}</option>)}
                </select>
              </div>

              {renderInput('GST Number', 'gstNumber')}
              {renderInput('PAN Number', 'panNumber')}
            </div>
            
            <div className="mt-2">
              {renderInput('Business Address', 'address')}
            </div>
            <div className="grid sm:grid-cols-2 gap-x-6">
              {renderInput('City', 'city')}
              {renderInput('State', 'state')}`;

const newStep1 = `              {renderInput('Trading Name', 'tradingName', true)}
              
              <div className="mb-5">
                <label className="block text-[11px] uppercase tracking-[0.08em] text-ira-teal mb-2">
                  Business Type <span className="text-ira-gold">*</span>
                </label>
                <select
                  name="businessType"
                  value={formData.businessType}
                  onChange={handleChange}
                  className={\`w-full bg-ira-ivory/50 border \${errors.businessType ? 'border-red-400' : 'border-ira-border'} px-4 py-3 text-[14px] text-ira-teal focus:outline-none focus:border-ira-teal transition-colors\`}
                >
                  <option value="">Select Type...</option>
                  {BUSINESS_TYPES.map(type => <option key={type} value={type}>{type}</option>)}
                </select>
                {errors.businessType && <p className="text-red-500 text-xs mt-1">{errors.businessType}</p>}
              </div>

              {renderInput('GST Number', 'gstNumber', true)}
              {renderInput('PAN Number', 'panNumber', true)}
            </div>
            
            <div className="mt-2">
              {renderInput('Business Address', 'address', true)}
            </div>
            <div className="grid sm:grid-cols-2 gap-x-6">
              {renderInput('City', 'city', true)}
              {renderInput('State', 'state', true)}`;

content = content.replace(oldStep1, newStep1);

// 4. Update Step 2 WhatsApp input
content = content.replace("{renderInput('WhatsApp Number', 'whatsapp', false, 'tel')}", "{renderInput('WhatsApp Number', 'whatsapp', true, 'tel')}");

// 5. Update Step 3
const oldStep3_1 = `            <div className="mb-8">
              <label className="block text-[11px] uppercase tracking-[0.08em] text-ira-teal mb-4">Buyer Type</label>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">`;

const newStep3_1 = `            <div className="mb-8">
              <label className="block text-[11px] uppercase tracking-[0.08em] text-ira-teal mb-4">
                Buyer Type <span className="text-ira-gold">*</span>
              </label>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">`;

content = content.replace(oldStep3_1, newStep3_1);

const oldStep3_2 = `                  </label>
                ))}
              </div>
            </div>

            <div className="mb-8">
              <label className="block text-[11px] uppercase tracking-[0.08em] text-ira-teal mb-4">Product Categories Required</label>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">`;

const newStep3_2 = `                  </label>
                ))}
              </div>
              {errors.buyerType && <p className="text-red-500 text-xs mt-2">{errors.buyerType}</p>}
            </div>

            <div className="mb-8">
              <label className="block text-[11px] uppercase tracking-[0.08em] text-ira-teal mb-4">
                Product Categories Required <span className="text-ira-gold">*</span>
              </label>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">`;

content = content.replace(oldStep3_2, newStep3_2);

const oldStep3_3 = `                  </label>
                ))}
              </div>
            </div>

            <div className="mb-5">
              <label className="block text-[11px] uppercase tracking-[0.08em] text-ira-teal mb-2">Approximate Monthly Purchase Value</label>
              <select
                name="monthlyPurchaseValue"
                value={formData.monthlyPurchaseValue}
                onChange={handleChange}
                className="w-full sm:w-1/2 bg-ira-ivory/50 border border-ira-border px-4 py-3 text-[14px] text-ira-teal focus:outline-none focus:border-ira-teal transition-colors"
              >
                <option value="">Select Range...</option>
                {PURCHASE_VALUES.map(val => <option key={val} value={val}>{val}</option>)}
              </select>
            </div>`;

const newStep3_3 = `                  </label>
                ))}
              </div>
              {errors.categoriesRequired && <p className="text-red-500 text-xs mt-2">{errors.categoriesRequired}</p>}
            </div>

            <div className="mb-5">
              <label className="block text-[11px] uppercase tracking-[0.08em] text-ira-teal mb-2">
                Approximate Monthly Purchase Value <span className="text-ira-gold">*</span>
              </label>
              <select
                name="monthlyPurchaseValue"
                value={formData.monthlyPurchaseValue}
                onChange={handleChange}
                className={\`w-full sm:w-1/2 bg-ira-ivory/50 border \${errors.monthlyPurchaseValue ? 'border-red-400' : 'border-ira-border'} px-4 py-3 text-[14px] text-ira-teal focus:outline-none focus:border-ira-teal transition-colors\`}
              >
                <option value="">Select Range...</option>
                {PURCHASE_VALUES.map(val => <option key={val} value={val}>{val}</option>)}
              </select>
              {errors.monthlyPurchaseValue && <p className="text-red-500 text-xs mt-1">{errors.monthlyPurchaseValue}</p>}
            </div>`;

content = content.replace(oldStep3_3, newStep3_3);

fs.writeFileSync(filePath, content, 'utf8');
console.log('Successfully updated TradeApplicationForm.tsx');
