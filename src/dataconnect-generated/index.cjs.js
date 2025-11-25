const { queryRef, executeQuery, mutationRef, executeMutation, validateArgs } = require('firebase/data-connect');

const connectorConfig = {
  connector: 'example',
  service: 'educonnect-hub',
  location: 'us-east4'
};
exports.connectorConfig = connectorConfig;

const createFacilityRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateFacility');
}
createFacilityRef.operationName = 'CreateFacility';
exports.createFacilityRef = createFacilityRef;

exports.createFacility = function createFacility(dc) {
  return executeMutation(createFacilityRef(dc));
};

const listFacilitiesRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'ListFacilities');
}
listFacilitiesRef.operationName = 'ListFacilities';
exports.listFacilitiesRef = listFacilitiesRef;

exports.listFacilities = function listFacilities(dc) {
  return executeQuery(listFacilitiesRef(dc));
};

const createGrievanceRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateGrievance', inputVars);
}
createGrievanceRef.operationName = 'CreateGrievance';
exports.createGrievanceRef = createGrievanceRef;

exports.createGrievance = function createGrievance(dcOrVars, vars) {
  return executeMutation(createGrievanceRef(dcOrVars, vars));
};

const listMyGrievancesRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'ListMyGrievances');
}
listMyGrievancesRef.operationName = 'ListMyGrievances';
exports.listMyGrievancesRef = listMyGrievancesRef;

exports.listMyGrievances = function listMyGrievances(dc) {
  return executeQuery(listMyGrievancesRef(dc));
};
