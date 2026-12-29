import Link from 'next/link';
import { redirect } from 'next/navigation';
import { listTasks } from '@/lib/repositories/tasks';
import { listProjects } from '@/lib/repositories/projects';
import { NewTaskForm } from '@/components/NewTaskForm';
import { Pagination } from '@/components/Pagination';
import { LogoutButton } from '@/components/LogoutButton';
import { requireUser } from '@/lib/auth';

export const dynamic = 'force-dynamic';

const PAGE_SIZE = 5;

export default async function TasksPage({ searchParams }: { searchParams: { page?: string } }) {
  const user = await requireUser();
  const requestedPage = Number(searchParams.page);
  const page = Number.isSafeInteger(requestedPage) && requestedPage > 0 && requestedPage <= 429496729 ? requestedPage : 1;
  const [{ items, pages, total }, projects] = await Promise.all([listTasks(user.id, page, PAGE_SIZE), listProjects(user.id)]);
  if (page > pages) redirect(`/tasks?page=${pages}`);
  return (
    <>
      <div className="userbar">
        <span>Logged in as {user.name}</span>
        <LogoutButton />
      </div>
      <NewTaskForm projects={projects} />
      {items.length === 0 ? (
        <p>No tasks yet. Add your first one.</p>
      ) : (
        <ul>
          {items.map((t) => (
            <li key={t.id} className="card">
              <Link href={`/tasks/${t.id}`}>{t.title}</Link> <small>{t.project.name}</small>
              {t.done ? ' (done)' : ''}
            </li>
          ))}
        </ul>
      )}
      <p>{total} tasks</p>
      <Pagination page={page} pages={pages} />
    </>
  );
}
