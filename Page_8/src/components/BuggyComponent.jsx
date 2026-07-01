function BuggyComponent(){

 throw new Error(
  "Crash Triggered"
 );

 return (
  <h1>Hello</h1>
 );

}

export default BuggyComponent;