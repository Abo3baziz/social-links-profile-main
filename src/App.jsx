import avaterImage from './assets/images/avatar-jessica.jpeg';
import Button from './Button';
function App() {
  return (
    <>
      <div className="bg-(--grey-900) px-5 py-28 flex justify-center h-screen">
        <div className="p-5 bg-(--grey-800) rounded-[10px] flex flex-col items-center text-white h-fit w-[21.5rem]">
          <img
            src={avaterImage}
            alt="Avater image"
            className="rounded-[15rem] size-22 mb-6"
          />
          <h1 className="font-medium text-[1.5rem] mb-2">Jessica Randall</h1>
          <p className="text-[0.875rem] text-(--green) font-medium mb-6">
            London, United Kingdom
          </p>
          <p className="text-[0.875rem] mb-6">
            "Front-end developer and avid reader."
          </p>
          <div className="flex flex-col gap-y-4 flex-wrap w-full">
            <Button text={'GitHub'} />
            <Button text={'Frontend Mentor'} />
            <Button text={'LinkedIn'} />
            <Button text={'Twitter'} />
            <Button text={'Instagram'} />
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
