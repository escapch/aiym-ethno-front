import { FC } from 'react';
import { cn } from '@/lib/utils';
import { Search, FolderOpen, PackageX, Info } from 'lucide-react';

interface EmptyProps {
  title?: string;
  text?: string;
  icon?: 'search' | 'box' | 'folder' | 'info';
  className?: string;
}

const icons = {
  search: Search,
  box: PackageX,
  folder: FolderOpen,
  info: Info,
};

export const Empty: FC<EmptyProps> = ({
  title = 'Ничего не найдено',
  text = 'Попробуйте изменить параметры поиска.',
  icon = 'info',
  className,
}) => {
  const Icon = icons[icon];

  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center text-center py-16 px-6 text-muted-foreground',
        className,
      )}
    >
      <div className="mb-4 rounded-full bg-muted p-4">
        <Icon className="h-10 w-10" />
      </div>

      <h3 className="text-xl font-bold mb-2 text-foreground">{title}</h3>
      <p className="max-w-md">{text}</p>
    </div>
  );
};
