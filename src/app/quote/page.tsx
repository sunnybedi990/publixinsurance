"use client";

import { useCallback, useState } from "react";
import { Car, Home, Package, Plus, Trash2, Download, Copy, Mail, Check, AlertCircle } from "lucide-react";
import TurnstileWidget from "@/components/TurnstileWidget";

type QuoteType = "auto" | "home" | "combined";

interface Driver {
  id: number;
  firstName: string;
  lastName: string;
  gender: string;
  dob: string;
  ssn: string;
  marital: string;
  dlNumber: string;
  dlState: string;
  dateLicensed: string;
  dlStatus: string;
  ageLicensed: string;
  relation: string;
  goodStudent: boolean;
  driverTraining: boolean;
  sr22: boolean;
}

interface Vehicle {
  id: number;
  year: string;
  make: string;
  model: string;
  vin: string;
  submodel: string;
  antitheft: string;
  restraints: string;
  abs: string;
  usage: string;
  annualMiles: string;
  ownership: string;
  principalDriver: string;
  odometer: string;
  costNew: string;
}

const defaultDriver = (id: number): Driver => ({
  id,
  firstName: "",
  lastName: "",
  gender: "",
  dob: "",
  ssn: "",
  marital: "",
  dlNumber: "",
  dlState: "IL",
  dateLicensed: "",
  dlStatus: "Valid",
  ageLicensed: "16",
  relation: id === 1 ? "Insured" : "Spouse",
  goodStudent: false,
  driverTraining: false,
  sr22: false,
});

const defaultVehicle = (id: number): Vehicle => ({
  id,
  year: "",
  make: "",
  model: "",
  vin: "",
  submodel: "",
  antitheft: "None",
  restraints: "Airbag Both Sides",
  abs: "Yes",
  usage: "Pleasure",
  annualMiles: "10000",
  ownership: "Owned",
  principalDriver: "1",
  odometer: "",
  costNew: "",
});

export default function QuotePage() {
  const [quoteType, setQuoteType] = useState<QuoteType>("combined");
  const [showModal, setShowModal] = useState(false);
  const [generatedXml, setGeneratedXml] = useState({ auto: "", home: "" });
  const [activeXmlTab, setActiveXmlTab] = useState<"auto" | "home">("auto");
  const [copied, setCopied] = useState(false);
  const [emailSent, setEmailSent] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(false);

  const handleToken = useCallback((token: string) => setTurnstileToken(token), []);
  const handleExpire = useCallback(() => setTurnstileToken(""), []);

  // Applicant State
  const [applicant, setApplicant] = useState({
    firstName: "",
    middleName: "",
    lastName: "",
    dob: "",
    ssn: "",
    gender: "",
    maritalStatus: "",
    industry: "",
    occupation: "",
    education: "",
  });

  // Address State
  const [address, setAddress] = useState({
    streetNumber: "",
    streetName: "",
    unitNumber: "",
    city: "",
    state: "IL",
    county: "",
    zip5: "",
    zip4: "",
    homePhone: "",
    mobilePhone: "",
    email: "",
    yearsAtAddress: "0",
    monthsAtAddress: "0",
  });

  // Co-Applicant State
  const [hasCoApplicant, setHasCoApplicant] = useState(false);
  const [coApplicant, setCoApplicant] = useState({
    firstName: "",
    middleName: "",
    lastName: "",
    dob: "",
    ssn: "",
    gender: "",
    maritalStatus: "",
    relation: "Spouse",
  });

  // Auto Insurance State
  const [drivers, setDrivers] = useState<Driver[]>([defaultDriver(1)]);
  const [vehicles, setVehicles] = useState<Vehicle[]>([defaultVehicle(1)]);
  const [autoPolicy, setAutoPolicy] = useState({
    priorCarrier: "",
    priorExpiration: "",
    yearsPrior: "0",
    yearsContinuous: "0",
    priorLiabilityLimit: "100/300",
    policyTerm: "6 Month",
    effectiveDate: "",
    ownership: "Home (owned)",
    coverageBi: "100/300",
    coveragePd: "100000",
    coverageMp: "10000",
    coverageUm: "100/300",
    compDed: "100",
    collisionDed: "500",
  });

  // Home Insurance State
  const [homeInfo, setHomeInfo] = useState({
    yearBuilt: "",
    sqft: "",
    stories: "2",
    baths: "2",
    construction: "",
    structure: "",
    roof: "",
    foundation: "Slab",
    heating: "Gas - Forced Air",
    dwellingUse: "Primary",
    occupancy: "Owner Occupied",
    purchaseDate: "",
    purchasePrice: "",
    swimmingPool: false,
    poolFenced: false,
    dog: false,
    trampoline: false,
  });

  const [homePolicy, setHomePolicy] = useState({
    priorCarrier: "",
    priorExpiration: "",
    yearsPrior: "0",
    policyTerm: "12 Month",
    policyType: "HO3",
    effectiveDate: "",
    dwellingCoverage: "",
    personalProperty: "",
    liability: "300000",
    deductible: "1000",
  });

  const [protectiveDevices, setProtectiveDevices] = useState({
    smokeDetector: "None",
    fireAlarm: "None",
    burglarAlarm: "None",
    deadbolt: false,
    fireExtinguisher: false,
  });

  // Helper functions
  const escapeXml = (str: string): string => {
    if (!str) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&apos;");
  };

  const addDriver = () => {
    if (drivers.length >= 6) return;
    setDrivers([...drivers, defaultDriver(drivers.length + 1)]);
  };

  const removeDriver = (id: number) => {
    if (drivers.length <= 1) return;
    setDrivers(drivers.filter((d) => d.id !== id).map((d, i) => ({ ...d, id: i + 1 })));
  };

  const updateDriver = (id: number, field: keyof Driver, value: string | boolean) => {
    setDrivers(drivers.map((d) => (d.id === id ? { ...d, [field]: value } : d)));
  };

  const addVehicle = () => {
    if (vehicles.length >= 6) return;
    setVehicles([...vehicles, defaultVehicle(vehicles.length + 1)]);
  };

  const removeVehicle = (id: number) => {
    if (vehicles.length <= 1) return;
    setVehicles(vehicles.filter((v) => v.id !== id).map((v, i) => ({ ...v, id: i + 1 })));
  };

  const updateVehicle = (id: number, field: keyof Vehicle, value: string) => {
    setVehicles(vehicles.map((v) => (v.id === id ? { ...v, [field]: value } : v)));
  };

  // Generate Auto XML
  const generateAutoXml = (): string => {
    const state = address.state || "IL";

    let xml = `<?xml version="1.0" encoding="utf-8"?>
<EZAUTO xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns="http://www.ezlynx.com/XMLSchema/Auto/V200">
  <Applicant>
    <ApplicantType>Applicant</ApplicantType>
    <PersonalInfo>
      <Name>
        <FirstName>${escapeXml(applicant.firstName)}</FirstName>
        <MiddleName>${escapeXml(applicant.middleName)}</MiddleName>
        <LastName>${escapeXml(applicant.lastName)}</LastName>
      </Name>
      <DOB>${applicant.dob}</DOB>
      <SSN>${escapeXml(applicant.ssn)}</SSN>
      <Gender>${escapeXml(applicant.gender)}</Gender>
      <MaritalStatus>${escapeXml(applicant.maritalStatus)}</MaritalStatus>
      <Industry>${escapeXml(applicant.industry)}</Industry>
      <Occupation>${escapeXml(applicant.occupation)}</Occupation>
      <YearsWithPreviousEmployer>0</YearsWithPreviousEmployer>
      <Education>${escapeXml(applicant.education)}</Education>
      <Relation>Insured</Relation>
    </PersonalInfo>
    <Address>
      <AddressCode>StreetAddress</AddressCode>
      <Addr1>
        <StreetName>${escapeXml(address.streetName)}</StreetName>
        <StreetNumber>${escapeXml(address.streetNumber)}</StreetNumber>
        <UnitNumber>${escapeXml(address.unitNumber)}</UnitNumber>
      </Addr1>
      <Addr2 />
      <City>${escapeXml(address.city)}</City>
      <StateCode>${escapeXml(state)}</StateCode>
      <County>${escapeXml(address.county)}</County>
      <Zip5>${escapeXml(address.zip5)}</Zip5>
      <Zip4>${escapeXml(address.zip4)}</Zip4>
      <Phone>
        <PhoneType>Home</PhoneType>
        <PhoneNumber>${escapeXml(address.homePhone)}</PhoneNumber>
      </Phone>
      <Phone>
        <PhoneType>Mobile</PhoneType>
        <PhoneNumber>${escapeXml(address.mobilePhone)}</PhoneNumber>
      </Phone>
      <Email>${escapeXml(address.email)}</Email>
      <BridgeEmailToCarriers>No</BridgeEmailToCarriers>
      <PreferredContactMethod>Phone (Mobile)</PreferredContactMethod>
      <PreferredContactTime>Anytime</PreferredContactTime>
      <Validation>Valid</Validation>
    </Address>
  </Applicant>`;

    if (hasCoApplicant && coApplicant.firstName) {
      xml += `
  <Applicant>
    <ApplicantType>CoApplicant</ApplicantType>
    <PersonalInfo>
      <Name>
        <FirstName>${escapeXml(coApplicant.firstName)}</FirstName>
        <MiddleName>${escapeXml(coApplicant.middleName)}</MiddleName>
        <LastName>${escapeXml(coApplicant.lastName)}</LastName>
      </Name>
      <DOB>${coApplicant.dob}</DOB>
      <SSN>${escapeXml(coApplicant.ssn)}</SSN>
      <Gender>${escapeXml(coApplicant.gender)}</Gender>
      <MaritalStatus>${escapeXml(coApplicant.maritalStatus)}</MaritalStatus>
      <Relation>${escapeXml(coApplicant.relation)}</Relation>
    </PersonalInfo>
    <Address>
      <AddressCode>StreetAddress</AddressCode>
      <Addr1>
        <StreetName>${escapeXml(address.streetName)}</StreetName>
        <StreetNumber>${escapeXml(address.streetNumber)}</StreetNumber>
        <UnitNumber>${escapeXml(address.unitNumber)}</UnitNumber>
      </Addr1>
      <Addr2 />
      <City>${escapeXml(address.city)}</City>
      <StateCode>${escapeXml(state)}</StateCode>
      <County>${escapeXml(address.county)}</County>
      <Zip5>${escapeXml(address.zip5)}</Zip5>
      <Zip4>${escapeXml(address.zip4)}</Zip4>
      <Email>${escapeXml(address.email)}</Email>
      <Validation>Valid</Validation>
    </Address>
  </Applicant>`;
    }

    xml += `
  <PriorPolicyInfo>
    <PriorCarrier>${escapeXml(autoPolicy.priorCarrier)}</PriorCarrier>
    <Expiration>${autoPolicy.priorExpiration}</Expiration>
    <YearsWithPriorCarrier>
      <Years>${autoPolicy.yearsPrior}</Years>
      <Months>0</Months>
    </YearsWithPriorCarrier>
    <YearsWithContinuousCoverage>
      <Years>${autoPolicy.yearsContinuous}</Years>
      <Months>0</Months>
    </YearsWithContinuousCoverage>
    <PriorLiabilityLimit>${escapeXml(autoPolicy.priorLiabilityLimit)}</PriorLiabilityLimit>
    <PriorPolicyTerm>6 Month</PriorPolicyTerm>
  </PriorPolicyInfo>
  <PolicyInfo>
    <PolicyTerm>${escapeXml(autoPolicy.policyTerm)}</PolicyTerm>
    <Package>Yes</Package>
    <Effective>${autoPolicy.effectiveDate}</Effective>
    <CreditCheckAuth>Yes</CreditCheckAuth>
  </PolicyInfo>
  <ResidenceInfo>
    <CurrentAddress>
      <YearsAtCurrent>
        <Years>${address.yearsAtAddress}</Years>
        <Months>${address.monthsAtAddress}</Months>
      </YearsAtCurrent>
      <Ownership>${escapeXml(autoPolicy.ownership)}</Ownership>
    </CurrentAddress>
  </ResidenceInfo>
  <Drivers>`;

    drivers.forEach((driver) => {
      xml += `
    <Driver id="${driver.id}">
      <Name>
        <FirstName>${escapeXml(driver.firstName)}</FirstName>
        <LastName>${escapeXml(driver.lastName)}</LastName>
      </Name>
      <Gender>${escapeXml(driver.gender)}</Gender>
      <DOB>${driver.dob}</DOB>
      <SSN>${escapeXml(driver.ssn)}</SSN>
      <DLNumber>${escapeXml(driver.dlNumber)}</DLNumber>
      <DLState>${escapeXml(driver.dlState)}</DLState>
      <DateLicensed>${driver.dateLicensed}</DateLicensed>
      <DLStatus>${escapeXml(driver.dlStatus)}</DLStatus>
      <AgeLicensed>${driver.ageLicensed}</AgeLicensed>
      <MaritalStatus>${escapeXml(driver.marital)}</MaritalStatus>
      <Relation>${escapeXml(driver.relation)}</Relation>
      <GoodStudent>${driver.goodStudent ? "Yes" : "No"}</GoodStudent>
      <Student100>No</Student100>
      <DriverTraining>${driver.driverTraining ? "Yes" : "No"}</DriverTraining>
      <PrincipalVehicle>${driver.id}</PrincipalVehicle>
      <Rated>Rated</Rated>
      <SR22>${driver.sr22 ? "Yes" : "No"}</SR22>
      <FR44>No</FR44>
      <LicenseRevokedSuspended>No</LicenseRevokedSuspended>
    </Driver>`;
    });

    xml += `
  </Drivers>
  <Vehicles>`;

    vehicles.forEach((vehicle) => {
      xml += `
    <Vehicle id="${vehicle.id}">
      <UseVinLookup>No</UseVinLookup>
      <UseVehicleLookupService>Yes</UseVehicleLookupService>
      <Year>${vehicle.year}</Year>
      <Vin>${escapeXml(vehicle.vin)}</Vin>
      <Make>${escapeXml(vehicle.make)}</Make>
      <Model>${escapeXml(vehicle.model)}</Model>
      <Sub-Model>${escapeXml(vehicle.submodel)}</Sub-Model>
      <Anti-Theft>${escapeXml(vehicle.antitheft)}</Anti-Theft>
      <PassiveRestraints>${escapeXml(vehicle.restraints)}</PassiveRestraints>
      <AntiLockBrake>${escapeXml(vehicle.abs)}</AntiLockBrake>
      <DaytimeRunningLights>Yes</DaytimeRunningLights>
      <Telematics>No</Telematics>
      <TransportationNetworkCompany>No</TransportationNetworkCompany>
    </Vehicle>`;
    });

    xml += `
  </Vehicles>
  <VehiclesUse>`;

    vehicles.forEach((vehicle) => {
      xml += `
    <VehicleUse id="${vehicle.id}">
      <Useage>${escapeXml(vehicle.usage)}</Useage>
      <OneWayMiles>0</OneWayMiles>
      <DaysPerWeek>5</DaysPerWeek>
      <WeeksPerMonth>4</WeeksPerMonth>
      <AnnualMiles>${vehicle.annualMiles}</AnnualMiles>
      <Ownership>${escapeXml(vehicle.ownership)}</Ownership>
      <Carpool>No</Carpool>
      <Odometer>${vehicle.odometer || "0"}</Odometer>
      <Performance>Standard</Performance>
      <NewVehicle>No</NewVehicle>
      <AdditionalModificationValue>0</AdditionalModificationValue>
      <AlternateGarage>No</AlternateGarage>
      <PrincipalOperator>${vehicle.principalDriver}</PrincipalOperator>
      <CostNew>${vehicle.costNew || "0"}</CostNew>
      <UsedForDelivery>No</UsedForDelivery>
      <PriorDamagePresent>No</PriorDamagePresent>
    </VehicleUse>`;
    });

    xml += `
  </VehiclesUse>
  <Coverages>
    <GeneralCoverage>
      <BI>${escapeXml(autoPolicy.coverageBi)}</BI>
      <PD>${autoPolicy.coveragePd}</PD>
      <MP>${autoPolicy.coverageMp}</MP>
      <UM>${escapeXml(autoPolicy.coverageUm)}</UM>
      <UIM>${escapeXml(autoPolicy.coverageUm)}</UIM>
      <Multipolicy>Yes</Multipolicy>
      <RetirementCommunity>No</RetirementCommunity>
      <AAADiscount>No</AAADiscount>
      <Multicar>${vehicles.length > 1 ? "Yes" : "No"}</Multicar>
    </GeneralCoverage>`;

    vehicles.forEach((vehicle) => {
      xml += `
    <VehicleCoverage id="${vehicle.id}">
      <OtherCollisionDeductible>${autoPolicy.compDed}</OtherCollisionDeductible>
      <CollisionDeductible>${autoPolicy.collisionDed}</CollisionDeductible>
      <FullGlass>Yes</FullGlass>
      <TowingDeductible>Unlimited</TowingDeductible>
      <RentalDeductible>30/900</RentalDeductible>
      <LiabilityNotRequired>No</LiabilityNotRequired>
      <LoanLeaseCoverage>No</LoanLeaseCoverage>
      <ReplacementCost>No</ReplacementCost>
    </VehicleCoverage>`;
    });

    xml += `
    <StateSpecificCoverage>
      <${state}-Coverages />
    </StateSpecificCoverage>
  </Coverages>
  <VehicleAssignments>`;

    vehicles.forEach((vehicle) => {
      xml += `
    <VehicleAssignment id="${vehicle.id}">`;
      drivers.forEach((driver) => {
        const pct = driver.id === parseInt(vehicle.principalDriver) ? 60 : 40;
        xml += `
      <DriverAssignment id="${driver.id}">${pct}</DriverAssignment>`;
      });
      xml += `
    </VehicleAssignment>`;
    });

    xml += `
  </VehicleAssignments>
  <GeneralInfo>
    <RatingStateCode>${escapeXml(state)}</RatingStateCode>
  </GeneralInfo>
</EZAUTO>`;

    return xml;
  };

  // Generate Home XML
  const generateHomeXml = (): string => {
    const state = address.state || "IL";
    const yearBuilt = homeInfo.yearBuilt || "2000";

    let xml = `<?xml version="1.0" encoding="utf-8"?>
<EZHOME xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns="http://www.ezlynx.com/XMLSchema/Home/V200">
  <Applicant>
    <ApplicantType>Applicant</ApplicantType>
    <PersonalInfo>
      <Name>
        <FirstName>${escapeXml(applicant.firstName)}</FirstName>
        <MiddleName>${escapeXml(applicant.middleName)}</MiddleName>
        <LastName>${escapeXml(applicant.lastName)}</LastName>
      </Name>
      <DOB>${applicant.dob}</DOB>
      <SSN>${escapeXml(applicant.ssn)}</SSN>
      <Gender>${escapeXml(applicant.gender)}</Gender>
      <MaritalStatus>${escapeXml(applicant.maritalStatus)}</MaritalStatus>
      <Relation>Insured</Relation>
      <Industry>${escapeXml(applicant.industry)}</Industry>
      <Occupation>${escapeXml(applicant.occupation)}</Occupation>
      <YearsWithEmployer>0</YearsWithEmployer>
      <YearsWithPreviousEmployer>0</YearsWithPreviousEmployer>
      <Education>${escapeXml(applicant.education)}</Education>
    </PersonalInfo>
    <Address>
      <AddressCode>StreetAddress</AddressCode>
      <Addr1>
        <StreetName>${escapeXml(address.streetName)}</StreetName>
        <StreetNumber>${escapeXml(address.streetNumber)}</StreetNumber>
        <UnitNumber>${escapeXml(address.unitNumber)}</UnitNumber>
      </Addr1>
      <Addr2 />
      <City>${escapeXml(address.city)}</City>
      <StateCode>${escapeXml(state)}</StateCode>
      <County>${escapeXml(address.county)}</County>
      <Zip5>${escapeXml(address.zip5)}</Zip5>
      <Zip4>${escapeXml(address.zip4)}</Zip4>
      <Phone>
        <PhoneType>Home</PhoneType>
        <PhoneNumber>${escapeXml(address.homePhone)}</PhoneNumber>
      </Phone>
      <Phone>
        <PhoneType>Mobile</PhoneType>
        <PhoneNumber>${escapeXml(address.mobilePhone)}</PhoneNumber>
      </Phone>
      <Email>${escapeXml(address.email)}</Email>
      <BridgeEmailToCarriers>No</BridgeEmailToCarriers>
      <PreferredContactMethod>Phone (Mobile)</PreferredContactMethod>
      <PreferredContactTime>Anytime</PreferredContactTime>
      <YearsAtAddress>${address.yearsAtAddress}</YearsAtAddress>
      <Validation>Valid</Validation>
      <MonthsAtAddress>${address.monthsAtAddress}</MonthsAtAddress>
    </Address>
  </Applicant>`;

    if (hasCoApplicant && coApplicant.firstName) {
      xml += `
  <Applicant>
    <ApplicantType>CoApplicant</ApplicantType>
    <PersonalInfo>
      <Name>
        <FirstName>${escapeXml(coApplicant.firstName)}</FirstName>
        <MiddleName>${escapeXml(coApplicant.middleName)}</MiddleName>
        <LastName>${escapeXml(coApplicant.lastName)}</LastName>
      </Name>
      <DOB>${coApplicant.dob}</DOB>
      <SSN>${escapeXml(coApplicant.ssn)}</SSN>
      <Gender>${escapeXml(coApplicant.gender)}</Gender>
      <MaritalStatus>${escapeXml(coApplicant.maritalStatus)}</MaritalStatus>
      <Relation>${escapeXml(coApplicant.relation)}</Relation>
    </PersonalInfo>
    <Address>
      <AddressCode>StreetAddress</AddressCode>
      <Addr1>
        <StreetName>${escapeXml(address.streetName)}</StreetName>
        <StreetNumber>${escapeXml(address.streetNumber)}</StreetNumber>
        <UnitNumber>${escapeXml(address.unitNumber)}</UnitNumber>
      </Addr1>
      <Addr2 />
      <City>${escapeXml(address.city)}</City>
      <StateCode>${escapeXml(state)}</StateCode>
      <County>${escapeXml(address.county)}</County>
      <Zip5>${escapeXml(address.zip5)}</Zip5>
      <Zip4>${escapeXml(address.zip4)}</Zip4>
      <Email>${escapeXml(address.email)}</Email>
      <Validation>Valid</Validation>
    </Address>
  </Applicant>`;
    }

    xml += `
  <PriorPolicyInfo>
    <PriorCarrier>${escapeXml(homePolicy.priorCarrier)}</PriorCarrier>
    <Expiration>${homePolicy.priorExpiration}</Expiration>
    <YearsWithPriorCarrier>
      <Years>${homePolicy.yearsPrior}</Years>
      <Months>0</Months>
    </YearsWithPriorCarrier>
    <YearsWithContinuousCoverage>
      <Years>${homePolicy.yearsPrior}</Years>
      <Months>0</Months>
    </YearsWithContinuousCoverage>
    <PriorPolicyPremium>0</PriorPolicyPremium>
  </PriorPolicyInfo>
  <PolicyInfo>
    <PolicyTerm>${escapeXml(homePolicy.policyTerm)}</PolicyTerm>
    <PolicyType>${escapeXml(homePolicy.policyType)}</PolicyType>
    <Package>Yes</Package>
    <Effective>${homePolicy.effectiveDate}</Effective>
    <CreditCheckAuth>Yes</CreditCheckAuth>
  </PolicyInfo>
  <RatingInfo>
    <PropertyInsCancelledLapsed>No</PropertyInsCancelledLapsed>
    <YearBuilt>${yearBuilt}</YearBuilt>
    <Dwelling>One Family</Dwelling>
    <NumberOfOccupants>2</NumberOfOccupants>
    <NumberOfUnitsInFireDivision>1</NumberOfUnitsInFireDivision>
    <DwellingUse>${escapeXml(homeInfo.dwellingUse)}</DwellingUse>
    <DwellingOccupancy>${escapeXml(homeInfo.occupancy)}</DwellingOccupancy>
    <DistanceToFireHydrant>1-500</DistanceToFireHydrant>
    <WithinCityLimits>Yes</WithinCityLimits>
    <DistanceToFireStation>5</DistanceToFireStation>
    <WithinFireDistrict>Yes</WithinFireDistrict>
    <ProtectionClass>1</ProtectionClass>
    <NumberOfStories>${escapeXml(homeInfo.stories)}</NumberOfStories>
    <NumberOfFullBaths>${homeInfo.baths}</NumberOfFullBaths>
    <Construction>${escapeXml(homeInfo.construction)}</Construction>
    <Structure>${escapeXml(homeInfo.structure)}</Structure>
    <Roof>${escapeXml(homeInfo.roof)}</Roof>
    <SwimmingPool>${homeInfo.swimmingPool ? "Yes" : "No"}</SwimmingPool>
    <SwimmingPoolFenced>${homeInfo.poolFenced ? "Yes" : "No"}</SwimmingPoolFenced>
    <DogOnPremises>${homeInfo.dog ? "Yes" : "No"}</DogOnPremises>
    <HeatingType>${escapeXml(homeInfo.heating)}</HeatingType>
    <RoofingUpdate>NOT UPDATED</RoofingUpdate>
    <RoofingUpdateYear>${yearBuilt}</RoofingUpdateYear>
    <ElectricalUpdate>NOT UPDATED</ElectricalUpdate>
    <ElectricalUpdateYear>${yearBuilt}</ElectricalUpdateYear>
    <PlumbingUpdate>NOT UPDATED</PlumbingUpdate>
    <PlumbingUpdateYear>${yearBuilt}</PlumbingUpdateYear>
    <HeatingUpdate>NOT UPDATED</HeatingUpdate>
    <HeatingUpdateYear>${yearBuilt}</HeatingUpdateYear>
    <UnderConstruction>No</UnderConstruction>
    <SquareFootage>${homeInfo.sqft}</SquareFootage>
    <PurchaseDate>${homeInfo.purchaseDate}</PurchaseDate>
    <PurchasePrice>${homeInfo.purchasePrice || "0"}</PurchasePrice>
    <Trampoline>${homeInfo.trampoline ? "Yes" : "No"}</Trampoline>
    <BusinessOnPremises>No</BusinessOnPremises>
    <FirstMortgagee>Yes</FirstMortgagee>
    <SecondMortgagee>No</SecondMortgagee>
    <ThirdMortgagee>No</ThirdMortgagee>
    <EquityLineOfCredit>No</EquityLineOfCredit>
    <CoSigner>No</CoSigner>
    <NumberOfOtherInterests>0</NumberOfOtherInterests>
    <Foundation>${escapeXml(homeInfo.foundation)}</Foundation>
    <RoofDesign>Gable</RoofDesign>
  </RatingInfo>
  <ReplacementCost>
    <ReplacementCost>${homePolicy.dwellingCoverage}</ReplacementCost>
    <Dwelling>${homePolicy.dwellingCoverage}</Dwelling>
    <LossOfUse>0</LossOfUse>
    <PersonalProperty>${homePolicy.personalProperty || "0"}</PersonalProperty>
    <PersonalLiability>${homePolicy.liability}</PersonalLiability>
    <MedicalPayments>1000</MedicalPayments>
    <NumberOfFamilies>1</NumberOfFamilies>
    <DeductibeInfo>
      <Deductible>${homePolicy.deductible}</Deductible>
      <TheftDeductible>1000</TheftDeductible>
    </DeductibeInfo>
    <RatingCredits>
      <RetireesCredit>No</RetireesCredit>
      <MatureDiscount>No</MatureDiscount>
      <RetirementCommunity>No</RetirementCommunity>
      <LimitedAccessCommunity>No</LimitedAccessCommunity>
      <GatedCommunity>No</GatedCommunity>
      <Multipolicy>Yes</Multipolicy>
      <NonSmoker>No</NonSmoker>
    </RatingCredits>
  </ReplacementCost>
  <Endorsements>
    <SpecialPersonalProperty>No</SpecialPersonalProperty>
    <IdentityTheft>
      <IdentityTheft>No</IdentityTheft>
    </IdentityTheft>
    <LossAssessment>
      <LossAssessment>Yes</LossAssessment>
      <Amount>5000</Amount>
    </LossAssessment>
    <ProtectiveDevices>
      <SmokeDetector>
        <BaseProtectionDevice>${escapeXml(protectiveDevices.smokeDetector)}</BaseProtectionDevice>
        <FireExtinguisher>${protectiveDevices.fireExtinguisher ? "Yes" : "No"}</FireExtinguisher>
      </SmokeDetector>
      <Fire>${escapeXml(protectiveDevices.fireAlarm)}</Fire>
      <BurglarAlarm>
        <BaseProtectionDevice>${escapeXml(protectiveDevices.burglarAlarm)}</BaseProtectionDevice>
        <DeadBolt>${protectiveDevices.deadbolt ? "Yes" : "No"}</DeadBolt>
        <VisibleToNeighbor>Yes</VisibleToNeighbor>
        <MannedSecurity>No</MannedSecurity>
      </BurglarAlarm>
    </ProtectiveDevices>
    <PersonalInjury>
      <PersonalInjury>Yes</PersonalInjury>
    </PersonalInjury>
    <ReplacementCostContent>
      <ReplacementCostContent>Yes</ReplacementCostContent>
      <Amount>0</Amount>
    </ReplacementCostContent>
    <Sinkhole>
      <SinkholeCollapse>Yes</SinkholeCollapse>
    </Sinkhole>
    <StateSpecificEndorsements>
      <${state}-Endorsements>
        <MineSubsidence>No</MineSubsidence>
      </${state}-Endorsements>
    </StateSpecificEndorsements>
  </Endorsements>
  <GeneralInfo>
    <RatingStateCode>${escapeXml(state)}</RatingStateCode>
  </GeneralInfo>
</EZHOME>`;

    return xml;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!turnstileToken) {
      setSubmitError(true);
      return;
    }
    setSubmitError(false);
    setSubmitting(true);

    const autoXml = quoteType === "home" ? "" : generateAutoXml();
    const homeXml = quoteType === "auto" ? "" : generateHomeXml();

    try {
      const fd = new FormData();
      fd.append("_formType", "Residential Quote Request");
      fd.append("cf-turnstile-response", turnstileToken);
      fd.append("quote_type", quoteType);
      fd.append("first_name", applicant.firstName);
      fd.append("last_name", applicant.lastName);
      fd.append("email_address", address.email);
      fd.append("mobile_phone", address.mobilePhone);
      if (address.homePhone) fd.append("home_phone", address.homePhone);
      const streetLine = [address.streetNumber, address.streetName, address.unitNumber]
        .filter(Boolean)
        .join(" ");
      const zipLine = [address.zip5, address.zip4].filter(Boolean).join("-");
      fd.append("address", `${streetLine}, ${address.city}, ${address.state} ${zipLine}`.trim());
      fd.append("drivers_count", String(drivers.length));
      fd.append("vehicles_count", String(vehicles.length));

      const ts = Date.now();
      if (autoXml) {
        fd.append(
          "auto_xml",
          new File([autoXml], `auto_${ts}.xml`, { type: "application/xml" })
        );
      }
      if (homeXml) {
        fd.append(
          "home_xml",
          new File([homeXml], `home_${ts}.xml`, { type: "application/xml" })
        );
      }

      const res = await fetch("/api/submit", { method: "POST", body: fd });
      if (!res.ok) throw new Error("Submit failed");

      setGeneratedXml({ auto: autoXml, home: homeXml });
      setActiveXmlTab(quoteType === "home" ? "home" : "auto");
      setShowModal(true);
    } catch {
      setSubmitError(true);
    } finally {
      setSubmitting(false);
    }
  };

  const downloadXml = (type: "auto" | "home" | "both") => {
    const download = (xml: string, filename: string) => {
      const blob = new Blob([xml], { type: "application/xml" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${filename}.xml`;
      a.click();
      URL.revokeObjectURL(url);
    };

    const timestamp = Date.now();
    if (type === "auto" || type === "both") {
      download(generatedXml.auto, `ezlynx_auto_${timestamp}`);
    }
    if (type === "home" || type === "both") {
      setTimeout(() => {
        download(generatedXml.home, `ezlynx_home_${timestamp}`);
      }, type === "both" ? 500 : 0);
    }
  };

  const copyToClipboard = () => {
    const xml = activeXmlTab === "auto" ? generatedXml.auto : generatedXml.home;
    navigator.clipboard.writeText(xml);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const sendEmail = async () => {
    // This would integrate with an email API
    // For now, we'll use mailto as a fallback
    const xml = quoteType === "combined"
      ? `AUTO XML:\n${generatedXml.auto}\n\nHOME XML:\n${generatedXml.home}`
      : activeXmlTab === "auto" ? generatedXml.auto : generatedXml.home;

    const subject = encodeURIComponent(`New Insurance Quote - ${applicant.firstName} ${applicant.lastName}`);
    const body = encodeURIComponent(`New quote request from ${applicant.firstName} ${applicant.lastName}\n\nEmail: ${address.email}\nPhone: ${address.mobilePhone}\n\nPlease find the XML data attached or below:\n\n${xml}`);

    window.location.href = `mailto:info@publixinsurance.com?subject=${subject}&body=${body}`;
    setEmailSent(true);
    setTimeout(() => setEmailSent(false), 3000);
  };

  const stateOptions = ["IL", "AL", "AZ", "CA", "FL", "GA", "IA", "IN", "KS", "KY", "MD", "MI", "MN", "MO", "NE", "NJ", "NY", "OH", "PA", "TX", "UT", "VA", "WA", "WI"];

  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Get Your Free Insurance Quote
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Fill out the form below and we&apos;ll provide you with competitive quotes from multiple carriers.
          </p>
        </div>

        {/* Quote Type Tabs */}
        <div className="flex justify-center gap-4 mb-8">
          {[
            { type: "auto" as QuoteType, icon: Car, label: "Auto Only" },
            { type: "home" as QuoteType, icon: Home, label: "Home Only" },
            { type: "combined" as QuoteType, icon: Package, label: "Auto + Home" },
          ].map(({ type, icon: Icon, label }) => (
            <button
              key={type}
              onClick={() => setQuoteType(type)}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all ${
                quoteType === type
                  ? "bg-blue-600 text-white shadow-lg"
                  : "bg-white text-gray-700 hover:bg-gray-100 border border-gray-200"
              }`}
            >
              <Icon size={20} />
              {label}
            </button>
          ))}
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Applicant Information */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Applicant Information</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">First Name *</label>
                <input
                  type="text"
                  required
                  value={applicant.firstName}
                  onChange={(e) => setApplicant({ ...applicant, firstName: e.target.value })}
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Middle Name</label>
                <input
                  type="text"
                  value={applicant.middleName}
                  onChange={(e) => setApplicant({ ...applicant, middleName: e.target.value })}
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Last Name *</label>
                <input
                  type="text"
                  required
                  value={applicant.lastName}
                  onChange={(e) => setApplicant({ ...applicant, lastName: e.target.value })}
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Date of Birth *</label>
                <input
                  type="date"
                  required
                  value={applicant.dob}
                  onChange={(e) => setApplicant({ ...applicant, dob: e.target.value })}
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">SSN</label>
                <input
                  type="text"
                  value={applicant.ssn}
                  onChange={(e) => setApplicant({ ...applicant, ssn: e.target.value })}
                  placeholder="XXX-XX-XXXX"
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Gender *</label>
                <select
                  required
                  value={applicant.gender}
                  onChange={(e) => setApplicant({ ...applicant, gender: e.target.value })}
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Select...</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Marital Status *</label>
                <select
                  required
                  value={applicant.maritalStatus}
                  onChange={(e) => setApplicant({ ...applicant, maritalStatus: e.target.value })}
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Select...</option>
                  <option value="Single">Single</option>
                  <option value="Married">Married</option>
                  <option value="Divorced">Divorced</option>
                  <option value="Widowed">Widowed</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Industry</label>
                <input
                  type="text"
                  value={applicant.industry}
                  onChange={(e) => setApplicant({ ...applicant, industry: e.target.value })}
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Occupation</label>
                <input
                  type="text"
                  value={applicant.occupation}
                  onChange={(e) => setApplicant({ ...applicant, occupation: e.target.value })}
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Education</label>
                <select
                  value={applicant.education}
                  onChange={(e) => setApplicant({ ...applicant, education: e.target.value })}
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Select...</option>
                  <option value="High School">High School</option>
                  <option value="Some College">Some College</option>
                  <option value="Associates">Associates</option>
                  <option value="Bachelors">Bachelors</option>
                  <option value="Masters">Masters</option>
                  <option value="Doctorate">Doctorate</option>
                </select>
              </div>
            </div>

            {/* Co-Applicant Toggle */}
            <div className="mt-6 pt-6 border-t border-gray-100">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={hasCoApplicant}
                  onChange={(e) => setHasCoApplicant(e.target.checked)}
                  className="w-5 h-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <span className="font-medium text-gray-900">Add Co-Applicant</span>
              </label>

              {hasCoApplicant && (
                <div className="mt-6 p-6 bg-gray-50 rounded-xl">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Co-Applicant Information</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">First Name *</label>
                      <input
                        type="text"
                        required={hasCoApplicant}
                        value={coApplicant.firstName}
                        onChange={(e) => setCoApplicant({ ...coApplicant, firstName: e.target.value })}
                        className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Middle Name</label>
                      <input
                        type="text"
                        value={coApplicant.middleName}
                        onChange={(e) => setCoApplicant({ ...coApplicant, middleName: e.target.value })}
                        className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Last Name *</label>
                      <input
                        type="text"
                        required={hasCoApplicant}
                        value={coApplicant.lastName}
                        onChange={(e) => setCoApplicant({ ...coApplicant, lastName: e.target.value })}
                        className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Date of Birth</label>
                      <input
                        type="date"
                        value={coApplicant.dob}
                        onChange={(e) => setCoApplicant({ ...coApplicant, dob: e.target.value })}
                        className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Gender</label>
                      <select
                        value={coApplicant.gender}
                        onChange={(e) => setCoApplicant({ ...coApplicant, gender: e.target.value })}
                        className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      >
                        <option value="">Select...</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Marital Status</label>
                      <select
                        value={coApplicant.maritalStatus}
                        onChange={(e) => setCoApplicant({ ...coApplicant, maritalStatus: e.target.value })}
                        className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      >
                        <option value="">Select...</option>
                        <option value="Single">Single</option>
                        <option value="Married">Married</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Relation</label>
                      <select
                        value={coApplicant.relation}
                        onChange={(e) => setCoApplicant({ ...coApplicant, relation: e.target.value })}
                        className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      >
                        <option value="Spouse">Spouse</option>
                        <option value="Domestic Partner">Domestic Partner</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Address Information */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Address Information</h2>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Street Number *</label>
                <input
                  type="text"
                  required
                  value={address.streetNumber}
                  onChange={(e) => setAddress({ ...address, streetNumber: e.target.value })}
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Street Name *</label>
                <input
                  type="text"
                  required
                  value={address.streetName}
                  onChange={(e) => setAddress({ ...address, streetName: e.target.value })}
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Unit/Apt #</label>
                <input
                  type="text"
                  value={address.unitNumber}
                  onChange={(e) => setAddress({ ...address, unitNumber: e.target.value })}
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">City *</label>
                <input
                  type="text"
                  required
                  value={address.city}
                  onChange={(e) => setAddress({ ...address, city: e.target.value })}
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">State *</label>
                <select
                  required
                  value={address.state}
                  onChange={(e) => setAddress({ ...address, state: e.target.value })}
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  {stateOptions.map((state) => (
                    <option key={state} value={state}>{state}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">ZIP Code *</label>
                <input
                  type="text"
                  required
                  value={address.zip5}
                  onChange={(e) => setAddress({ ...address, zip5: e.target.value })}
                  maxLength={5}
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">County</label>
                <input
                  type="text"
                  value={address.county}
                  onChange={(e) => setAddress({ ...address, county: e.target.value })}
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Mobile Phone *</label>
                <input
                  type="tel"
                  required
                  value={address.mobilePhone}
                  onChange={(e) => setAddress({ ...address, mobilePhone: e.target.value })}
                  placeholder="(XXX) XXX-XXXX"
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Home Phone</label>
                <input
                  type="tel"
                  value={address.homePhone}
                  onChange={(e) => setAddress({ ...address, homePhone: e.target.value })}
                  placeholder="(XXX) XXX-XXXX"
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email *</label>
                <input
                  type="email"
                  required
                  value={address.email}
                  onChange={(e) => setAddress({ ...address, email: e.target.value })}
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Years at Address</label>
                <input
                  type="number"
                  min="0"
                  value={address.yearsAtAddress}
                  onChange={(e) => setAddress({ ...address, yearsAtAddress: e.target.value })}
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Months at Address</label>
                <input
                  type="number"
                  min="0"
                  max="11"
                  value={address.monthsAtAddress}
                  onChange={(e) => setAddress({ ...address, monthsAtAddress: e.target.value })}
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
          </div>

          {/* Auto Insurance Section */}
          {(quoteType === "auto" || quoteType === "combined") && (
            <>
              {/* Drivers */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold text-gray-900">Drivers</h2>
                  <button
                    type="button"
                    onClick={addDriver}
                    className="flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-600 rounded-lg font-medium hover:bg-blue-100 transition-colors"
                  >
                    <Plus size={18} />
                    Add Driver
                  </button>
                </div>

                {drivers.map((driver, index) => (
                  <div key={driver.id} className={`${index > 0 ? "mt-6 pt-6 border-t border-gray-100" : ""}`}>
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-semibold text-gray-900">Driver {driver.id}</h3>
                      {drivers.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeDriver(driver.id)}
                          className="flex items-center gap-1 text-red-600 hover:text-red-700"
                        >
                          <Trash2 size={16} />
                          Remove
                        </button>
                      )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">First Name *</label>
                        <input
                          type="text"
                          required
                          value={driver.firstName}
                          onChange={(e) => updateDriver(driver.id, "firstName", e.target.value)}
                          className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Last Name *</label>
                        <input
                          type="text"
                          required
                          value={driver.lastName}
                          onChange={(e) => updateDriver(driver.id, "lastName", e.target.value)}
                          className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Gender *</label>
                        <select
                          required
                          value={driver.gender}
                          onChange={(e) => updateDriver(driver.id, "gender", e.target.value)}
                          className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        >
                          <option value="">Select...</option>
                          <option value="Male">Male</option>
                          <option value="Female">Female</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Date of Birth *</label>
                        <input
                          type="date"
                          required
                          value={driver.dob}
                          onChange={(e) => updateDriver(driver.id, "dob", e.target.value)}
                          className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">SSN</label>
                        <input
                          type="text"
                          value={driver.ssn}
                          onChange={(e) => updateDriver(driver.id, "ssn", e.target.value)}
                          className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">License Number *</label>
                        <input
                          type="text"
                          required
                          value={driver.dlNumber}
                          onChange={(e) => updateDriver(driver.id, "dlNumber", e.target.value)}
                          className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">License State *</label>
                        <select
                          required
                          value={driver.dlState}
                          onChange={(e) => updateDriver(driver.id, "dlState", e.target.value)}
                          className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        >
                          {stateOptions.map((state) => (
                            <option key={state} value={state}>{state}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-6">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={driver.goodStudent}
                          onChange={(e) => updateDriver(driver.id, "goodStudent", e.target.checked)}
                          className="w-4 h-4 rounded border-gray-300 text-blue-600"
                        />
                        <span className="text-sm text-gray-700">Good Student</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={driver.driverTraining}
                          onChange={(e) => updateDriver(driver.id, "driverTraining", e.target.checked)}
                          className="w-4 h-4 rounded border-gray-300 text-blue-600"
                        />
                        <span className="text-sm text-gray-700">Driver Training</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={driver.sr22}
                          onChange={(e) => updateDriver(driver.id, "sr22", e.target.checked)}
                          className="w-4 h-4 rounded border-gray-300 text-blue-600"
                        />
                        <span className="text-sm text-gray-700">SR22 Required</span>
                      </label>
                    </div>
                  </div>
                ))}
              </div>

              {/* Vehicles */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold text-gray-900">Vehicles</h2>
                  <button
                    type="button"
                    onClick={addVehicle}
                    className="flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-600 rounded-lg font-medium hover:bg-blue-100 transition-colors"
                  >
                    <Plus size={18} />
                    Add Vehicle
                  </button>
                </div>

                {vehicles.map((vehicle, index) => (
                  <div key={vehicle.id} className={`${index > 0 ? "mt-6 pt-6 border-t border-gray-100" : ""}`}>
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-semibold text-gray-900">Vehicle {vehicle.id}</h3>
                      {vehicles.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeVehicle(vehicle.id)}
                          className="flex items-center gap-1 text-red-600 hover:text-red-700"
                        >
                          <Trash2 size={16} />
                          Remove
                        </button>
                      )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Year *</label>
                        <input
                          type="number"
                          required
                          min="1980"
                          max="2026"
                          value={vehicle.year}
                          onChange={(e) => updateVehicle(vehicle.id, "year", e.target.value)}
                          className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Make *</label>
                        <input
                          type="text"
                          required
                          value={vehicle.make}
                          onChange={(e) => updateVehicle(vehicle.id, "make", e.target.value)}
                          className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Model *</label>
                        <input
                          type="text"
                          required
                          value={vehicle.model}
                          onChange={(e) => updateVehicle(vehicle.id, "model", e.target.value)}
                          className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">VIN *</label>
                        <input
                          type="text"
                          required
                          maxLength={17}
                          value={vehicle.vin}
                          onChange={(e) => updateVehicle(vehicle.id, "vin", e.target.value)}
                          className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Usage</label>
                        <select
                          value={vehicle.usage}
                          onChange={(e) => updateVehicle(vehicle.id, "usage", e.target.value)}
                          className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        >
                          <option value="Pleasure">Pleasure</option>
                          <option value="Commute">Commute</option>
                          <option value="Business">Business</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Annual Miles</label>
                        <input
                          type="number"
                          min="0"
                          value={vehicle.annualMiles}
                          onChange={(e) => updateVehicle(vehicle.id, "annualMiles", e.target.value)}
                          className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Ownership</label>
                        <select
                          value={vehicle.ownership}
                          onChange={(e) => updateVehicle(vehicle.id, "ownership", e.target.value)}
                          className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        >
                          <option value="Owned">Owned</option>
                          <option value="Leased">Leased</option>
                          <option value="Financed">Financed</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Principal Driver</label>
                        <select
                          value={vehicle.principalDriver}
                          onChange={(e) => updateVehicle(vehicle.id, "principalDriver", e.target.value)}
                          className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        >
                          {drivers.map((d) => (
                            <option key={d.id} value={d.id.toString()}>Driver {d.id}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Auto Policy Info */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8">
                <h2 className="text-xl font-bold text-gray-900 mb-6">Auto Policy Information</h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Prior Carrier</label>
                    <input
                      type="text"
                      value={autoPolicy.priorCarrier}
                      onChange={(e) => setAutoPolicy({ ...autoPolicy, priorCarrier: e.target.value })}
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Prior Expiration</label>
                    <input
                      type="date"
                      value={autoPolicy.priorExpiration}
                      onChange={(e) => setAutoPolicy({ ...autoPolicy, priorExpiration: e.target.value })}
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Effective Date *</label>
                    <input
                      type="date"
                      required
                      value={autoPolicy.effectiveDate}
                      onChange={(e) => setAutoPolicy({ ...autoPolicy, effectiveDate: e.target.value })}
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Policy Term</label>
                    <select
                      value={autoPolicy.policyTerm}
                      onChange={(e) => setAutoPolicy({ ...autoPolicy, policyTerm: e.target.value })}
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="6 Month">6 Month</option>
                      <option value="12 Month">12 Month</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">BI Coverage</label>
                    <select
                      value={autoPolicy.coverageBi}
                      onChange={(e) => setAutoPolicy({ ...autoPolicy, coverageBi: e.target.value })}
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="25/50">25/50</option>
                      <option value="50/100">50/100</option>
                      <option value="100/300">100/300</option>
                      <option value="250/500">250/500</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Comp Deductible</label>
                    <select
                      value={autoPolicy.compDed}
                      onChange={(e) => setAutoPolicy({ ...autoPolicy, compDed: e.target.value })}
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="100">$100</option>
                      <option value="250">$250</option>
                      <option value="500">$500</option>
                      <option value="1000">$1,000</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Collision Deductible</label>
                    <select
                      value={autoPolicy.collisionDed}
                      onChange={(e) => setAutoPolicy({ ...autoPolicy, collisionDed: e.target.value })}
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="250">$250</option>
                      <option value="500">$500</option>
                      <option value="1000">$1,000</option>
                    </select>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* Home Insurance Section */}
          {(quoteType === "home" || quoteType === "combined") && (
            <>
              {/* Property Information */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8">
                <h2 className="text-xl font-bold text-gray-900 mb-6">Property Information</h2>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Year Built *</label>
                    <input
                      type="number"
                      required
                      min="1800"
                      max="2026"
                      value={homeInfo.yearBuilt}
                      onChange={(e) => setHomeInfo({ ...homeInfo, yearBuilt: e.target.value })}
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Square Footage *</label>
                    <input
                      type="number"
                      required
                      min="0"
                      value={homeInfo.sqft}
                      onChange={(e) => setHomeInfo({ ...homeInfo, sqft: e.target.value })}
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Stories</label>
                    <select
                      value={homeInfo.stories}
                      onChange={(e) => setHomeInfo({ ...homeInfo, stories: e.target.value })}
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="1">1</option>
                      <option value="1.5">1.5</option>
                      <option value="2">2</option>
                      <option value="2.5">2.5</option>
                      <option value="3">3</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Full Baths</label>
                    <input
                      type="number"
                      min="1"
                      value={homeInfo.baths}
                      onChange={(e) => setHomeInfo({ ...homeInfo, baths: e.target.value })}
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Construction *</label>
                    <select
                      required
                      value={homeInfo.construction}
                      onChange={(e) => setHomeInfo({ ...homeInfo, construction: e.target.value })}
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">Select...</option>
                      <option value="Frame">Frame</option>
                      <option value="Brick Veneer">Brick Veneer</option>
                      <option value="Masonry">Masonry</option>
                      <option value="Superior">Superior</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Structure *</label>
                    <select
                      required
                      value={homeInfo.structure}
                      onChange={(e) => setHomeInfo({ ...homeInfo, structure: e.target.value })}
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">Select...</option>
                      <option value="Dwelling">Dwelling</option>
                      <option value="Row Home">Row Home</option>
                      <option value="Townhouse">Townhouse</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Roof Type *</label>
                    <select
                      required
                      value={homeInfo.roof}
                      onChange={(e) => setHomeInfo({ ...homeInfo, roof: e.target.value })}
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">Select...</option>
                      <option value="Asphalt Shingle">Asphalt Shingle</option>
                      <option value="Wood Shake">Wood Shake</option>
                      <option value="Metal">Metal</option>
                      <option value="Tile">Tile</option>
                      <option value="Slate">Slate</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Foundation</label>
                    <select
                      value={homeInfo.foundation}
                      onChange={(e) => setHomeInfo({ ...homeInfo, foundation: e.target.value })}
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="Slab">Slab</option>
                      <option value="Basement">Basement</option>
                      <option value="Crawlspace">Crawlspace</option>
                      <option value="Pier">Pier</option>
                    </select>
                  </div>
                </div>

                <div className="flex flex-wrap gap-6">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={homeInfo.swimmingPool}
                      onChange={(e) => setHomeInfo({ ...homeInfo, swimmingPool: e.target.checked })}
                      className="w-4 h-4 rounded border-gray-300 text-blue-600"
                    />
                    <span className="text-sm text-gray-700">Swimming Pool</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={homeInfo.dog}
                      onChange={(e) => setHomeInfo({ ...homeInfo, dog: e.target.checked })}
                      className="w-4 h-4 rounded border-gray-300 text-blue-600"
                    />
                    <span className="text-sm text-gray-700">Dog on Premises</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={homeInfo.trampoline}
                      onChange={(e) => setHomeInfo({ ...homeInfo, trampoline: e.target.checked })}
                      className="w-4 h-4 rounded border-gray-300 text-blue-600"
                    />
                    <span className="text-sm text-gray-700">Trampoline</span>
                  </label>
                </div>
              </div>

              {/* Home Policy Info */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8">
                <h2 className="text-xl font-bold text-gray-900 mb-6">Home Policy Information</h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Prior Carrier</label>
                    <input
                      type="text"
                      value={homePolicy.priorCarrier}
                      onChange={(e) => setHomePolicy({ ...homePolicy, priorCarrier: e.target.value })}
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Prior Expiration</label>
                    <input
                      type="date"
                      value={homePolicy.priorExpiration}
                      onChange={(e) => setHomePolicy({ ...homePolicy, priorExpiration: e.target.value })}
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Effective Date *</label>
                    <input
                      type="date"
                      required
                      value={homePolicy.effectiveDate}
                      onChange={(e) => setHomePolicy({ ...homePolicy, effectiveDate: e.target.value })}
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Dwelling Coverage *</label>
                    <input
                      type="number"
                      required
                      min="0"
                      value={homePolicy.dwellingCoverage}
                      onChange={(e) => setHomePolicy({ ...homePolicy, dwellingCoverage: e.target.value })}
                      placeholder="e.g., 300000"
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Personal Property</label>
                    <input
                      type="number"
                      min="0"
                      value={homePolicy.personalProperty}
                      onChange={(e) => setHomePolicy({ ...homePolicy, personalProperty: e.target.value })}
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Liability</label>
                    <select
                      value={homePolicy.liability}
                      onChange={(e) => setHomePolicy({ ...homePolicy, liability: e.target.value })}
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="100000">$100,000</option>
                      <option value="300000">$300,000</option>
                      <option value="500000">$500,000</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Deductible</label>
                    <select
                      value={homePolicy.deductible}
                      onChange={(e) => setHomePolicy({ ...homePolicy, deductible: e.target.value })}
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="500">$500</option>
                      <option value="1000">$1,000</option>
                      <option value="2500">$2,500</option>
                      <option value="5000">$5,000</option>
                    </select>
                  </div>
                </div>

                <h3 className="text-lg font-semibold text-gray-900 mb-4">Protective Devices</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Smoke Detector</label>
                    <select
                      value={protectiveDevices.smokeDetector}
                      onChange={(e) => setProtectiveDevices({ ...protectiveDevices, smokeDetector: e.target.value })}
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="None">None</option>
                      <option value="Local">Local</option>
                      <option value="Central Station">Central Station</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Fire Alarm</label>
                    <select
                      value={protectiveDevices.fireAlarm}
                      onChange={(e) => setProtectiveDevices({ ...protectiveDevices, fireAlarm: e.target.value })}
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="None">None</option>
                      <option value="Local">Local</option>
                      <option value="Central Station">Central Station</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Burglar Alarm</label>
                    <select
                      value={protectiveDevices.burglarAlarm}
                      onChange={(e) => setProtectiveDevices({ ...protectiveDevices, burglarAlarm: e.target.value })}
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="None">None</option>
                      <option value="Local">Local</option>
                      <option value="Central Station">Central Station</option>
                    </select>
                  </div>
                </div>

                <div className="flex flex-wrap gap-6">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={protectiveDevices.deadbolt}
                      onChange={(e) => setProtectiveDevices({ ...protectiveDevices, deadbolt: e.target.checked })}
                      className="w-4 h-4 rounded border-gray-300 text-blue-600"
                    />
                    <span className="text-sm text-gray-700">Deadbolt Locks</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={protectiveDevices.fireExtinguisher}
                      onChange={(e) => setProtectiveDevices({ ...protectiveDevices, fireExtinguisher: e.target.checked })}
                      className="w-4 h-4 rounded border-gray-300 text-blue-600"
                    />
                    <span className="text-sm text-gray-700">Fire Extinguisher</span>
                  </label>
                </div>
              </div>
            </>
          )}

          {/* Submit Button */}
          <div className="flex flex-col items-center gap-4">
            <TurnstileWidget onToken={handleToken} onExpire={handleExpire} />
            {submitError && (
              <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm">
                <AlertCircle size={18} />
                {turnstileToken
                  ? "Something went wrong. Please try again or call us at (630) 550-0150."
                  : "Please complete the verification challenge."}
              </div>
            )}
            <button
              type="submit"
              disabled={submitting || !turnstileToken}
              className="bg-blue-600 text-white px-12 py-4 rounded-xl font-semibold text-lg hover:bg-blue-700 transition-all hover:-translate-y-0.5 hover:shadow-lg disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:shadow-none"
            >
              {submitting ? "Sending…" : "Generate Quote"}
            </button>
          </div>
        </form>

        {/* XML Modal */}
        {showModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={() => setShowModal(false)}>
            <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden" onClick={(e) => e.stopPropagation()}>
              <div className="p-6 border-b border-gray-100">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-bold text-gray-900">Generated XML</h2>
                  <button
                    onClick={() => setShowModal(false)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>

                {/* XML Tabs for Combined */}
                {quoteType === "combined" && (
                  <div className="flex gap-2 mt-4">
                    <button
                      onClick={() => setActiveXmlTab("auto")}
                      className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                        activeXmlTab === "auto"
                          ? "bg-blue-600 text-white"
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                      }`}
                    >
                      Auto XML
                    </button>
                    <button
                      onClick={() => setActiveXmlTab("home")}
                      className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                        activeXmlTab === "home"
                          ? "bg-blue-600 text-white"
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                      }`}
                    >
                      Home XML
                    </button>
                  </div>
                )}
              </div>

              <div className="p-6 overflow-auto max-h-[50vh]">
                <textarea
                  readOnly
                  value={activeXmlTab === "auto" ? generatedXml.auto : generatedXml.home}
                  className="w-full h-96 font-mono text-sm p-4 bg-gray-50 border border-gray-200 rounded-lg"
                />
              </div>

              <div className="p-6 border-t border-gray-100 flex flex-wrap gap-3">
                <button
                  onClick={copyToClipboard}
                  className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 transition-colors"
                >
                  {copied ? <Check size={18} /> : <Copy size={18} />}
                  {copied ? "Copied!" : "Copy to Clipboard"}
                </button>
                <button
                  onClick={() => downloadXml(activeXmlTab)}
                  className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
                >
                  <Download size={18} />
                  Download {activeXmlTab === "auto" ? "Auto" : "Home"} XML
                </button>
                {quoteType === "combined" && (
                  <button
                    onClick={() => downloadXml("both")}
                    className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition-colors"
                  >
                    <Download size={18} />
                    Download Both
                  </button>
                )}
                <button
                  onClick={sendEmail}
                  className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg font-medium hover:bg-purple-700 transition-colors"
                >
                  <Mail size={18} />
                  {emailSent ? "Email Opened!" : "Send via Email"}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
