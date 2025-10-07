import LanguageSelector from "components/atoms/LanguageSelector";
import Button from "components/ui/Button";
import Input from "components/ui/Input";
import AuthContext from "context/AuthContext";
import React, { useContext, useState } from "react";
import { Link } from "react-router-dom";

export default function SignIn() {
  const { login } = useContext(AuthContext);

  const [visitorType, setVisitorType] = useState<"artist" | "studio">("artist");

  const handleSubmit = (event: any) => {
    event.preventDefault();
    const formData: FormData = new FormData(event.target);
    login?.({
      email: formData.get("email") as string,
      password: formData.get("password") as string,
    });
  };

  return (
    // <div className="flex min-h-full min-w-[50%] flex-col justify-center px-6 py-12 lg:px-8">
    //   <div className="sm:mx-auto sm:w-full sm:max-w-sm">
    //     <Link to={"/"}>
    //       <img
    //         className="mx-auto h-10 w-auto"
    //         src={require("assets/images/logo.png")}
    //         alt="Your Company"
    //       />
    //     </Link>
    //     <h2 className="mt-10 text-center text-2xl font-bold leading-9 tracking-tight">
    //       Sign in to your account
    //     </h2>
    //   </div>

    //   <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
    //     <form onSubmit={handleSubmit} className="space-y-6">
    //       <div>
    //         <label
    //           htmlFor="email"
    //           className="block text-sm font-medium leading-6"
    //         >
    //           Email address
    //         </label>
    //         <div className="mt-2">
    //           <Input
    //             className={`w-full`}
    //             type={"email"}
    //             name={"email"}
    //             placeholder={""}
    //             autoComplete="email"
    //             onChange={function (
    //               e: React.ChangeEvent<HTMLInputElement>
    //             ): void {
    //               // throw new Error("Function not implemented.");
    //             }}
    //           />
    //         </div>
    //       </div>
    //       <div>
    //         <div className="flex items-center justify-between">
    //           <label
    //             htmlFor="password"
    //             className="block text-sm font-medium leading-6"
    //           >
    //             Password
    //           </label>
    //           <div className="text-sm">
    //             <a
    //               href="#"
    //               className="font-semibold text-primary hover:text-indigo-500"
    //             >
    //               Forgot password?
    //             </a>
    //           </div>
    //         </div>
    //         <div className="mt-2">
    //           <Input
    //             className={`w-full`}
    //             type={"password"}
    //             name={"password"}
    //             placeholder={""}
    //             autoComplete="current-password"
    //             onChange={function (
    //               e: React.ChangeEvent<HTMLInputElement>
    //             ): void {
    //               // throw new Error("Function not implemented.");
    //             }}
    //           />
    //         </div>
    //       </div>
    //       <div>
    //         <Button type="submit" isAction={true} className="w-full">
    //           Sign in
    //         </Button>
    //       </div>
    //     </form>

    //     <p className="mt-10 text-center text-sm text-gray-500">
    //       Not a member?
    //       <Link
    //         to="/auth/sign-up"
    //         className="font-semibold leading-6 text-primary hover:text-indigo-500 pl-2"
    //       >
    //         Create an account
    //       </Link>
    //     </p>
    //   </div>
    // </div>
    <div className="grid w-full h-full place-items-center px-32 text-neutral2">
      <div className="grid md:grid-cols-2">
        {/* <!-- Right column container with background and description--> */}
        <div className="relative flex items-center rounded-xl bg-gradient-to-tl from-primary1 to-primary2 my-10 pr-10">
          <div className="absolute -top-10 left-10">
            <LanguageSelector />
          </div>
          <div className="px-4 py-6 text-white md:mx-6 md:p-12">
            <h4 className="mb-6 text-3xl font-semibold pl-6 font-marker">
              We are more than <br></br>just a company !
            </h4>
            <p className="text-sm">
              Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
              enim ad minim veniam, quis nostrud exercitation ullamco laboris
              nisi ut aliquip ex ea commodo consequat.
            </p>
          </div>
        </div>
        {/* <!-- Left column container--> */}
        <div className="px-4 md:px-0 bg-gray-800/50 backdrop-blur-md -ml-10">
          <div className="md:mx-6 md:p-12">
            {/* <!--Logo--> */}
            <Link
              className="flex items-center justify-center gap-2 pr-3 mb-10 mx-auto"
              to="/"
            >
              {/* <img
            src={require("assets/images/logo.png")}
            alt="logo"
            className="h-12"
          /> */}
              <span className="h-3 w-3 rounded-full shadow-lg bg-primary"></span>
              <h1 className="font-extrabold text-3xl text-neutral2 font-poppins">
                StudioSphere
              </h1>
            </Link>

            <div className="flex items-center justify-center gap-3 my-10">
              <span className="pr-3 font-bold">Are you an : </span>
              <button
                onClick={() => setVisitorType("artist")}
                className={`${
                  visitorType === "artist"
                    ? "bg-primary"
                    : "bg-neutral2 text-neutral"
                } font-semibold px-6 py-1 rounded-full`}
              >
                Artist
              </button>
              <button
                onClick={() => setVisitorType("studio")}
                className={`${
                  visitorType === "studio"
                    ? "bg-primary"
                    : "bg-neutral2 text-neutral"
                } font-semibold px-6 py-1 rounded-full`}
              >
                Studio Owner
              </button>
            </div>

            <form>
              <p className="mb-4 font-medium">Please login to your account</p>
              {/* <!--Username input--> */}
              <div className="relative mb-4" data-twe-input-wrapper-init>
                <Input
                  type={"text"}
                  name={"email"}
                  placeholder={"name@example.com"}
                  onChange={function (
                    e: React.ChangeEvent<HTMLInputElement>
                  ): void {
                    // throw new Error("Function not implemented.");
                  }}
                  className={"w-full bg-gray-200/70 text-neutral"}
                />
              </div>

              {/* <!--Password input--> */}
              <div className="relative mb-4" data-twe-input-wrapper-init>
                <Input
                  type={"password"}
                  name={"password"}
                  placeholder={"********"}
                  onChange={function (
                    e: React.ChangeEvent<HTMLInputElement>
                  ): void {
                    // throw new Error("Function not implemented.");
                  }}
                  className={"w-full bg-gray-200/70 text-neutral"}
                />
              </div>

              {/* <!--Submit button--> */}
              <div className="mb-10 pb-1 pt-1 text-center">
                <Button isAction size="md" className="w-full">
                  Log in
                </Button>

                {/* <!--Forgot password link--> */}
                <div className="flex items-center gap-2 pt-3 justify-center px-6">
                  <span className="text-gray-300 text-sm">
                    Forgot password ?
                  </span>{" "}
                  <Link to="/contact" className="text-sm hover:text-primary">
                    Contact us.
                  </Link>
                </div>
              </div>

              {/* <!--Register button--> */}
              <div className="flex items-center justify-between pb-6">
                <p className="mb-0 me-2">Don't have an account ?</p>
                <Link
                  to={"../sign-up"}
                  type="button"
                  className="inline-block rounded border-2 border-danger px-6 pb-[6px] pt-2 text-xs font-medium uppercase leading-normal text-danger transition duration-150 ease-in-out hover:border-danger-600 hover:bg-danger-50/50 hover:text-danger-600 focus:border-danger-600 focus:bg-danger-50/50 focus:text-danger-600 focus:outline-none focus:ring-0 active:border-danger-700 active:text-danger-700 dark:hover:bg-rose-950 dark:focus:bg-rose-950"
                  data-twe-ripple-init
                  data-twe-ripple-color="light"
                >
                  Register
                </Link>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
