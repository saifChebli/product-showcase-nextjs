import Link from "next/link";

export default function Home() {
  return (
    <div className="p-10">
      <h1 className='text-3xl font-bold'>Welcome 👋</h1>
      <Link href='/products'>
        <button className="mt-4 bg-blue-500 text-white px-4 py-2">
          View Products
        </button>
      </Link>
    </div>
  );
}
