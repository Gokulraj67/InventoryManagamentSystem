    package com.inventoryManagamentSystem.Service;

    import com.inventoryManagamentSystem.Entities.Product;
    import com.inventoryManagamentSystem.Entities.Supplier;
    import com.inventoryManagamentSystem.Repositories.SupplierRepo;
    import org.springframework.stereotype.Service;

    import java.util.ArrayList;
    import java.util.List;

    @Service
    public class SupplierService {

        private final SupplierRepo supplierRepo;

        public SupplierService(SupplierRepo supplierRepo){
            this.supplierRepo=supplierRepo;
        }

        //addSupplier
        public Supplier addSupplier(Supplier supplier){
            //getting productList
            List<Product> productList = new ArrayList<>();
            if(supplier.getProductsList()!=null){
                for(Product product : supplier.getProductsList()){
                    productList.add(product);
                }
            }
            supplier.setProductsList(productList);



            return supplierRepo.save(supplier);
        }

        //deleteSupplier
        public void deleteSupplierById(Long id ){
            if(!supplierRepo.existsById(id)){
                throw new RuntimeException("Id not found");
            }
            supplierRepo.deleteById(id);
        }
        //updateSupplier
        public Supplier updateSupplier(Long id , Supplier supplier){
            Supplier exisitingSupplier = getSupplierById(id);

            exisitingSupplier.setName(supplier.getName());
            exisitingSupplier.setVendorName(supplier.getVendorName());
            exisitingSupplier.setContact(supplier.getContact());


            return supplierRepo.save(exisitingSupplier);
        }
        //getSupplier
        public Supplier getSupplierById(Long id){
            return supplierRepo.findById(id).orElseThrow(()-> new RuntimeException("id not found !"));
        }

        public List<Supplier> getAllSupplier(){
           return   supplierRepo.findAll();
        }

    }
