class ApiResponse {
    constructor(statuseCode,data=null,message="success"){
        this.statusCode=statuseCode;
        this.success=statuseCode<400;
        this.message=message;
        this.data=data;
    }
}
export default ApiResponse;

