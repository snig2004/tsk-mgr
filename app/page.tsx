import Header from '@/components/Header';
import Footer from '@/components/Footer';
import TaskList from '@/components/TaskList';
import AddTask from '@/components/AddTask';

export default function Home() {
  return (
    <div className="max-w-[480px] mx-auto min-h-screen bg-white dark:bg-[#111418] shadow-sm flex flex-col relative">
      <Header />
      <main className="flex-1 px-6">
        <TaskList />
        <AddTask />
      </main>
      <Footer />
    </div>
  );
}
