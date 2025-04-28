import Header from './header';
import Sidebar from './sidebar';

export const BaseTemplate = (props: {
  leftNav: React.ReactNode;
  rightNav?: React.ReactNode;
  children: React.ReactNode;
}) => {
  return (
    <div className="w-full text-gray-700 antialiased min-h-dvh">
      <Header />
      <main className="gap-5 [&>:fisrt-child]:flex-shrink-0 grid grid-cols-[280px_minmax(0,1fr)]">
        <Sidebar />
        <div className="w-full">
          {props.children}
        </div>
      </main>
    </div>
  );
};
