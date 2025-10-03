import DisplayIcons from "@/assets/icons/DisplayIcons";
import Main from "@/assets/images/StarIcon.png";
import HeaderGreeting from "@/components/statusGreeting";
import { Picker } from "@react-native-picker/picker";
import axios from "axios";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, FlatList, Image, Pressable, StatusBar, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const MenuContent = [
  { id: 1, name: "Acquisition", icon: DisplayIcons.AcquisitionIcon, link: "" },
  { id: 2, name: "Dog Registration", icon: DisplayIcons.DogRegistrationIcon, link: "" },
  { id: 3, name: "DailyCare and Welfare", icon: DisplayIcons.DailyCareIcon, link: "" },
  { id: 4, name: "Breeding Management", icon: DisplayIcons.BreedingManagementIcon, link: "" },
  { id: 5, name: "Dog Status Management", icon: DisplayIcons.DogStatusManagementIcon, link: "" },
  { id: 6, name: "Sales and Rehoming", icon: DisplayIcons.SalesRehomingIcon, link: "" },
  { id: 7, name: "Dog Training", icon: DisplayIcons.DogTrainingIcon, link: "" },
  { id: 8, name: "CRM and Social", icon: DisplayIcons.CRMIcon, link: "" },
  { id: 9, name: "Dog Competition", icon: DisplayIcons.DogCompetitionIcon, link: "" },
  { id: 10, name: "Kennel Club Registration", icon: DisplayIcons.KennelClubRegistrationIcon, link: "" },
  { id: 11, name: "Procurement", icon: DisplayIcons.ProcurementIcon, link: "" },
  { id: 12, name: "Inventory Management", icon: DisplayIcons.InventoryManagementIcon, link: "" },
  { id: 13, name: "HRM", icon:  Main, link: "" },
  { id: 14, name: "Finance", icon: DisplayIcons.FinanceIcon, link: "" },
  { id: 15, name: "Menu", icon: Main, link: "" },
];

const hrmPermissions = [
  { name: "Employee Management", value: false },
  { name: "Payroll", value: false },
  { name: "Attendance", value: false },
  { name: "Recruitment", value: false },
];

const financePermissions = [
  { name: "Invoicing", value: false },
  { name: "Expenses", value: false },
  { name: "Financial Reporting", value: false },
  { name: "Budgeting", value: false },
];

const menuPermissions = [
  { name: "Finance", value: false },
  { name: "HRM", value: false },
  { name: "Inventory Management", value: false },
  { name: "Procurement", value: false },
  { name: "Kennel Club Registration", value: false },
  { name: "Dog Competition", value: false },
  { name: "CRM and Social", value: false },
  { name: "Dog Training", value: false },
  { name: "Sales and Rehoming", value: false },
  { name: "Dog Status Management", value: false },
  { name: "Breeding Management", value: false },
  { name: "DailyCare and Welfare", value: false },
  { name: "Dog Registration", value: false },
  { name: "Acquisition", value: false },
  { name: "Menu", value: false },
];

const acquisitionPermissions =[
  {name:"acquisition", value: false},
  {name:"sourceSetup", value: false},
  {name:"notificationsandAlerts", value: false},
  {name:"reports", value: false},
]

const registrationModulePermissions = [
  { name: "Dog Registration", value: false },
  {name:"DogRegistrationReports", value: false}
 
];
const dailyCareModulePermissions = [
  { name: "Feeding Schedules", value: false },
  { name: "Grooming Schedules", value: false },
  { name: "Kennel Cleaning Schedule", value: false },
  { name: "Vaccination Records", value: false },
  { name: "Behavioral Tracking", value: false },
  { name: "Exercise Routines", value: false },
  { name: "Health Monitoring", value: false },
  { name: "Add Kennel", value: false },
{ name: "Daily Care Reports", value: false },

]

const breedingModulePermissions = [
  { name: "Heat Tracking", value: false },
  { name: "Breeding Planning", value: false },
  { name: "Stud Selection and Acquisition", value: false },
{ name: "Breeding Initiation", value: false },
  { name: "Whelping", value: false },
  
  { name: "Stud Return", value: false },
  { name: "Breeding Reports", value: false },
];

const dogStatusModulePermissions = [
  
  { name: "Status Update Management", value: false },
  { name: "Status Reports", value: false },
]

const salesRehomingModulePermissions = [
  { name: "Customer Reach Outs", value: false },
  { name: "Customer Creation", value: false },
  { name: "Reservations and Payments", value: false },
  { name: "Rehoming Process Initiation", value: false },
  { name: "Vet Analysis", value: false },
  { name: "Finalization and Logistics", value: false },
  { name: "Sales Reports", value: false },
]

const dogTrainingModulePermissions = [
  { name: "Training Program Creation", value: false },
  { name: "Trainer Assignment", value: false },
  { name: "Progress Tracking", value: false },
  { name: "Training Session Scheduling", value: false },
  { name: "Training Reports", value: false },
]

const crmModulePermissions = [
  { name: "Contact Management", value: false },
  { name: "Communication Logs", value: false },
  { name: "Engagement Tracking", value: false },
  { name: "Campaign Management", value: false },
  { name: "CRM Reports", value: false },
]

const dogCompetitionModulePermissions = [
  { name: "Competition Registration", value: false },
  { name: "Event Scheduling", value: false },
  { name: "Participant Management", value: false },
  { name: "Results Recording", value: false },
  { name: "Competition Reports", value: false },
]

const kennelClubRegistrationModulePermissions = [
  { name: "Club Registration", value: false },
  { name: "Membership Management", value: false },
  { name: "Event Participation", value: false },
  { name: "Club Reports", value: false },
]

const procurementModulePermissions = [
  { name: "Requisition Entry", value: false },
  { name: "Requisition Review", value: false },
  { name: "Purchase Order PO", value: false },
  { name: "Supplier Creation and Management", value: false },
  { name: "Goods Receive Note GRN", value: false },
  { name: "Procurement Reports", value: false },
]

const inventoryManagementModulePermissions = [
  { name: "Stock Entry Receival", value: false },
  { name: "Stock Adjustment", value: false },
  { name: "Stock Transfer", value: false },
  { name: "Inventory Audits", value: false },
  { name: "Analytics", value: false },
  { name: "Inventory Reports", value: false },
]
const Menu = () => {
  const router = useRouter();
  const [selectedRole, setSelectedRole] = useState("");
  const [modalOpen, setModalOpen] = useState<string|null>(null);
  const [gottenName, setGottenName] = useState("");
  const [hrmPerms, setHrmPerms] = useState(hrmPermissions);
  const [financePerms, setFinancePerms] = useState(financePermissions);
  const [menuPerms, setMenuPerms] = useState(menuPermissions);
  const [acquisitionPerms, setAcquisitionPerms] = useState(acquisitionPermissions);
  const [registrationPerms, setRegistrationPerms] = useState(registrationModulePermissions);
  const [breedingPerms, setBreedingPerms] = useState(breedingModulePermissions);
const [dogStatusPerms, setDogStatusPerms] = useState(dogStatusModulePermissions);
const [salesRehomingPerms, setSalesRehomingPerms] = useState(salesRehomingModulePermissions);
const [dogTrainingPerms, setDogTrainingPerms] = useState(dogTrainingModulePermissions);
const [crmPerms, setCrmPerms] = useState(crmModulePermissions);
const [dogCompetitionPerms, setDogCompetitionPerms] = useState(dogCompetitionModulePermissions);
const [kennelClubPerms, setKennelClubPerms] = useState(kennelClubRegistrationModulePermissions);
const [procurementPerms, setProcurementPerms] = useState(procurementModulePermissions);
const [inventoryManagementPerms, setInventoryManagementPerms] = useState(inventoryManagementModulePermissions);
const [dailycarePerms, setDailyCarePerms] = useState(dailyCareModulePermissions);
const [loading, setloading] = useState(false)
  const [otherPerms, setOtherPerms] = useState({});
  const [rolesFetched, setrolesFetched] = useState<any[]>([]);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  // fetch roles
  useEffect(() => {
    const fetchRoles = async () => {
      try {
        const response = await axios.get(`${process.env.EXPO_PUBLIC_BACKEND_URL}/roles`);
        console.log("Roles fetched:", response.data);
        setrolesFetched(response.data);
      } catch (err) {
        console.error("Error fetching roles:", err);
        setError("Failed to fetch roles.");
        setTimeout(() => setError(null), 3000);
      }
    };
    fetchRoles();
  }, []);

  const getPermissionsForModule = (moduleName: string) => {
    switch (moduleName) {
      case "hrm":
        return hrmPerms;
      case "finance":
        return financePerms;
      case "menu":
        return menuPerms;
      case "acquisition":
        return acquisitionPerms;
      case "dogregistration":
        return registrationPerms;
      case "breedingmanagement":
        return breedingPerms;
      case "dogstatusmanagement":
        return dogStatusPerms;
      case "salesandrehoming":
        return salesRehomingPerms;
      case "dogtraining":
        return dogTrainingPerms;
      case "crmandsocial":
        return crmPerms;
      case "dogcompetition":
        return dogCompetitionPerms;
      case "kennelclubregistration":
        return kennelClubPerms;
      case "procurement":
        return procurementPerms;
      case "inventorymanagement":
        return inventoryManagementPerms;
      case "dailycareandwelfare":
        return dailycarePerms;
        

      default:
        return [
          {
            name:
              MenuContent.find(
                (item) =>
                  item.name.toLowerCase().replace(/ & /g, "").replace(/\s/g, "") ===
                  moduleName
              )?.name ?? moduleName,
            value: otherPerms[moduleName] || false,
          },
        ];
    }
  };

  const updatePermissionsForModule = (moduleName: string, updatedPerms: any[]) => {
    switch (moduleName) {
      case "hrm":
        setHrmPerms(updatedPerms);
        break;
      case "finance":
        setFinancePerms(updatedPerms);
        break;
      case "menu":
        setMenuPerms(updatedPerms);
        break;
      case "acquisition":
        setAcquisitionPerms(updatedPerms);
        break;
      case "dogregistration":
        setRegistrationPerms(updatedPerms);
        break;
      case "breedingmanagement":
        setBreedingPerms(updatedPerms);
        break;
      case "dogstatusmanagement":
        setDogStatusPerms(updatedPerms);
        break;  
      case "salesandrehoming":
        setSalesRehomingPerms(updatedPerms);
        break;
      case "dogtraining":
        setDogTrainingPerms(updatedPerms);
        break;
      case "crmandsocial":
        setCrmPerms(updatedPerms);
        break;
      case "dogcompetition":
        setDogCompetitionPerms(updatedPerms);
        break;
      case "kennelclubregistration":
        setKennelClubPerms(updatedPerms);
        break;
      case "procurement":
        setProcurementPerms(updatedPerms);
        break;
      case "inventorymanagement":
        setInventoryManagementPerms(updatedPerms);
        break;
      case "dailycareandwelfare":
        setDailyCarePerms(updatedPerms);
        break;


      default:
        setOtherPerms((prev) => ({ ...prev, [moduleName]: updatedPerms[0].value }));
        break;
    }
  };

  const handleAssignRoles = async () => {
    setloading(true);
    if (!selectedRole) {
      setError("Please select a role to assign permissions.");
      setloading(false);
      return;
    }
    const allPermissions = {
      hrm: hrmPerms,
      finance: financePerms,
      menu: menuPerms,
      acquisition: acquisitionPerms,
      dogregistration: registrationPerms,
      breedingmanagement: breedingPerms,
      dogstatusmanagement: dogStatusPerms,
      salesrehoming: salesRehomingPerms,
      dogtraining: dogTrainingPerms,
     dogcompetition: dogCompetitionPerms,
      kennelclubregistration: kennelClubPerms,
      procurement: procurementPerms,
      inventorymanagement: inventoryManagementPerms,
      dailycareandwelfare: dailycarePerms,
       crmandsocial: crmPerms,
      ...Object.keys(otherPerms).reduce(
        (acc, key) => ({
          ...acc,
          [key]: [
            {
              name:
                MenuContent.find(
                  (item) =>
                    item.name.toLowerCase().replace(/ & /g, "").replace(/\s/g, "") ===
                    key
                )?.name ?? key,
              value: otherPerms[key],
            },
          ],
        }),
        {}
      ),
    };


    const permissionsArray = Object.entries(allPermissions).flatMap(
      ([module, perms]) =>
        perms.map((perm: any) => ({
          name: perm.name,
          value: perm.value,
          module,
        }))
    );

    try {
      // console.log("Submitting permissions:", {
      //   roleName: selectedRole,
      //   permissions: permissionsArray,
      // });
     await axios.post(
        `${process.env.EXPO_PUBLIC_BACKEND_URL}/permissions`,
        { roleName: selectedRole, permissions: permissionsArray }
        
      );
     
      setMessage("Permissions successfully assigned!");
      setTimeout(() => setMessage(null), 3000);
      // clear
      setAcquisitionPerms(acquisitionPermissions)
      setBreedingPerms(breedingModulePermissions)
      setRegistrationPerms(registrationModulePermissions)
      setDailyCarePerms(dailyCareModulePermissions)
      setSalesRehomingPerms(salesRehomingModulePermissions)
      setDogStatusPerms(dogStatusModulePermissions)
      setDogTrainingPerms(dogTrainingModulePermissions)
      setCrmPerms(crmModulePermissions)
      setDogCompetitionPerms(dogCompetitionModulePermissions)
      setKennelClubPerms(kennelClubRegistrationModulePermissions)
      setProcurementPerms(procurementModulePermissions)
      setInventoryManagementPerms(inventoryManagementModulePermissions)
      setHrmPerms(hrmPermissions)
      setFinancePerms(financePermissions)
      setMenuPerms(menuPermissions)
    } catch (err) {
      console.error("Error submitting permissions:", err);
      setError("Failed to assign permissions.");
      setTimeout(() => setError(null), 3000);
    }
    finally{
      setloading(false);
    }
  };

  const handleTogglePermission = (moduleName: string, permName: string) => {
    const perms = getPermissionsForModule(moduleName);
    const updatedPerms = perms.map((perm) =>
      perm.name === permName ? { ...perm, value: !perm.value } : perm
    );
    updatePermissionsForModule(moduleName, updatedPerms);
  };

  const handleMenuPress = (name: string) => {
    const clear = name.toLowerCase().replace(/ & /g, "").replace(/\s/g, "");
    setGottenName(name);
    setModalOpen(clear);
  };

  return (
    <SafeAreaView className="flex-1 bg-white/50">
      <StatusBar hidden={true} />
      <HeaderGreeting userName="Alex" />
      <Text className="text-2xl font-bold text-gray-800 px-4 mt-3">
        Menu Bar Section
      </Text>
      <View className="h-[2px] bg-gray-300 mx-4 mb-3 rounded-full" />

      {message && (
        <View className="bg-green-200 p-2 rounded-md mx-4 my-2">
          <Text className="text-green-800">{message}</Text>
        </View>
      )}
      {error && (
        <View className="bg-red-200 p-2 rounded-md mx-4 my-2">
          <Text className="text-red-800">{error}</Text>
        </View>
      )}

      <FlatList
        data={MenuContent}
        numColumns={3}
        keyExtractor={(item) => item.id.toString()}
        columnWrapperStyle={{ justifyContent: "space-between" }}
        renderItem={({ item }) => (
          <Pressable
            className="bg-white shadow-xl rounded-xl active:scale-95 p-3 m-1 items-center justify-center"
            style={{ flex: 1, minHeight: 100, maxWidth: "30%" }}
            onPress={() => handleMenuPress(item.name)}
          >
            <Image
              source={item.icon}
              style={{ width: 40, height: 40, marginBottom: 8 }}
            />
            <Text
              className="text-center text-sm"
              numberOfLines={2}
              ellipsizeMode="tail"
            >
              {item.name}
            </Text>
          </Pressable>
        )}
      />

      <View className="bg-white flex items-center rounded-xl gap-y-1 p-1 my-4 mx-0">
        <Text className="text-sm text-black">Assign Permisssions to the role</Text>
        <Picker
          selectedValue={selectedRole}
          style={{
            height: 50,
            width: "80%",
            color:"black",
            backgroundColor: "#EEEEEE",
            borderRadius: 8,
          }}
          onValueChange={(itemValue) => setSelectedRole(itemValue)}
        >
          {rolesFetched.map((role: any) => (
            
            <Picker.Item key={role.id} label={role.name} value={role.name}/>
          ))}
        </Picker>
      
  <Pressable
  onPress={handleAssignRoles}
  className="bg-[#FAEBD7] border border-[#145A32] rounded-xl px-5 py-3 active:opacity-80"
  disabled={loading}
>
{
  loading?
  (
    <View className="flex flex-row justify-center items-center gap-1">
      <ActivityIndicator size="small" color="#145A32" />
      <Text className="text-[#145A32] font-medium text-base tracking-wide ml-2">
        Assigning...
      </Text>
    </View>
  
  ):(
    <View className="flex flex-row justify-center items-center gap-1">
    <Text className="text-[#145A32] font-medium text-base tracking-wide">
      Assign Permissions
    </Text>
  </View>
  )
}



</Pressable>

      </View>

      {modalOpen && (
        <View className="absolute z-50 top-10 left-3 right-3 bg-white p-4 rounded-lg shadow-lg opacity-95">
          <Text className="text-lg font-bold mb-4">
            Permissions for {gottenName}
          </Text>
          {getPermissionsForModule(modalOpen).map((perm) => (
            <Pressable
              key={perm.name}
              onPress={() => handleTogglePermission(modalOpen, perm.name)}
              className="flex-row items-center my-2"
            >
              <View
                className={`w-5 h-5 mr-2 border ${
                  perm.value ? "bg-blue-500" : "bg-white"
                }`}
              />
              <Text>{perm.name}</Text>
            </Pressable>
          ))}
          <View className="flex-row justify-end mt-4">
            <Pressable onPress={() => setModalOpen(null)}>
              <Text className="text-blue-500">Close</Text>
            </Pressable>
          </View>
        </View>
      )}
    </SafeAreaView>
  );
};

export default Menu;
