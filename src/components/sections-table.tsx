"use client";

import * as React from "react";
import {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  Badge,
} from "@/components/ui/badge";
import {
  Button,
} from "@/components/ui/button";
import {
  Checkbox,
} from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Input,
} from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import {
  ChevronLeft,
  ChevronRight,
  CircleCheck,
  FileText,
  Hash,
  Layers,
  MoreVertical,
  Pencil,
  Plus,
  Target,
  Trash2,
  User,
} from "lucide-react";

interface SectionRow {
  id: number;
  header: string;
  section_type: string;
  status: string;
  target: string;
  limit_value: string | number;
  reviewer: string;
}

interface SectionsApiResponse {
  data: SectionRow[];
  total: number;
  totalPages: number;
}

interface VisibleColumns {
  header: boolean;
  section_type: boolean;
  status: boolean;
  target: boolean;
  limit: boolean;
  reviewer: boolean;
}

type VisibleColumn = keyof VisibleColumns;
type DialogMode = "add" | "edit";
type HeaderSort = "asc" | "desc" | null;

const emptyVisibleColumns: VisibleColumns = {
  header: true,
  section_type: true,
  status: true,
  target: true,
  limit: true,
  reviewer: true,
};

export default function SectionsTable() {
  const [rows, setRows] =
    useState<SectionRow[]>([]);

  const [selectedRows, setSelectedRows] =
    useState<number[]>([]);

  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] =
    useState(1);

  const [loading, setLoading] =
    useState(true);

  const [
    editDialogOpen,
    setEditDialogOpen,
  ] = useState(false);

  const [editingRow, setEditingRow] =
    useState<SectionRow | null>(null);

  const [dialogMode, setDialogMode] =
    useState<DialogMode>("edit");

  const [headerSort, setHeaderSort] =
    useState<HeaderSort>(null);

  const [
    visibleColumns,
    setVisibleColumns,
  ] = useState<VisibleColumns>(
    emptyVisibleColumns,
  );

  const fetchData =
    useCallback(async (): Promise<void> => {
      try {
        setLoading(true);

        const response = await fetch(
          `/api/sections?page=${page}&limit=${limit}`,
        );

        if (!response.ok) {
          throw new Error(
            `Request failed with status ${response.status}`,
          );
        }

        const result =
          (await response.json()) as SectionsApiResponse;

        setRows(result.data);
        setTotal(result.total);
        setTotalPages(result.totalPages);
        setSelectedRows([]);
      } catch (error: unknown) {
        if (error instanceof Error) {
          console.error(
            "Error fetching sections:",
            error.message,
          );
        } else {
          console.error(
            "Unknown error fetching sections",
          );
        }
      } finally {
        setLoading(false);
      }
    }, [page, limit]);

  useEffect(() => {
    void fetchData();
  }, [fetchData]);

  const visibleColumnCount =
    Object.values(visibleColumns).filter(
      Boolean,
    ).length + 2;

  const displayedRows = useMemo(() => {
    if (headerSort === null) {
      return rows;
    }

    return [...rows].sort((first, second) => {
      const firstHeader =
        first.header.toLowerCase();

      const secondHeader =
        second.header.toLowerCase();

      return headerSort === "asc"
        ? firstHeader.localeCompare(
            secondHeader,
          )
        : secondHeader.localeCompare(
            firstHeader,
          );
    });
  }, [rows, headerSort]);

  function toggleColumn(
    column: VisibleColumn,
  ): void {
    setVisibleColumns((current) => ({
      ...current,
      [column]: !current[column],
    }));
  }

  function toggleRow(id: number): void {
    setSelectedRows((current) =>
      current.includes(id)
        ? current.filter(
            (rowId) => rowId !== id,
          )
        : [...current, id],
    );
  }

  function toggleAllRows(): void {
    if (
      rows.length > 0 &&
      selectedRows.length === rows.length
    ) {
      setSelectedRows([]);
      return;
    }

    setSelectedRows(
      rows.map((row) => row.id),
    );
  }

  function handleHeaderSort(): void {
    setHeaderSort((current) => {
      if (current === null) {
        return "asc";
      }

      if (current === "asc") {
        return "desc";
      }

      return null;
    });
  }

  function handleEdit(
    row: SectionRow,
  ): void {
    setEditingRow({ ...row });
    setDialogMode("edit");
    setEditDialogOpen(true);
  }

  function handleAdd(): void {
    setEditingRow({
      id: Date.now(),
      header: "",
      section_type: "",
      status: "",
      target: "",
      limit_value: "",
      reviewer: "",
    });

    setDialogMode("add");
    setEditDialogOpen(true);
  }

  function handleDelete(id: number): void {
    setRows((current) =>
      current.filter(
        (row) => row.id !== id,
      ),
    );

    setSelectedRows((current) =>
      current.filter(
        (rowId) => rowId !== id,
      ),
    );

    setTotal((current) =>
      Math.max(0, current - 1),
    );
  }

  function updateEditingRow(
    field: keyof Omit<SectionRow, "id">,
    value: string,
  ): void {
    setEditingRow((current) => {
      if (!current) {
        return current;
      }

      return {
        ...current,
        [field]: value,
      };
    });
  }

  function saveRow(): void {
    if (!editingRow) {
      return;
    }

    if (dialogMode === "edit") {
      setRows((current) =>
        current.map((row) =>
          row.id === editingRow.id
            ? editingRow
            : row,
        ),
      );
    } else {
      setRows((current) => [
        ...current,
        editingRow,
      ]);

      setTotal((current) => current + 1);
    }

    setEditDialogOpen(false);
    setEditingRow(null);
  }

  function getStatusBadge(
    status: string,
  ): React.ReactNode {
    if (status === "Done") {
      return (
        <Badge
          variant="outline"
          className="border-green-200 text-green-600"
        >
          <span className="mr-1 h-2 w-2 rounded-full bg-green-500" />
          Done
        </Badge>
      );
    }

    return (
      <Badge
        variant="outline"
        className="border-gray-200 text-gray-600"
      >
        <span className="mr-1 h-2 w-2 rounded-full bg-gray-400" />
        In Process
      </Badge>
    );
  }

  const allRowsSelected =
    rows.length > 0 &&
    selectedRows.length === rows.length;

  return (
    <div className="w-full space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
          >
            Outline
          </Button>

          <Button
            variant="ghost"
            size="sm"
          >
            Past Performance
            <span className="ml-1 rounded-full bg-gray-200 px-1.5 text-xs">
              3
            </span>
          </Button>

          <Button
            variant="ghost"
            size="sm"
          >
            Key Personnel
            <span className="ml-1 rounded-full bg-gray-200 px-1.5 text-xs">
              2
            </span>
          </Button>

          <Button
            variant="ghost"
            size="sm"
          >
            Focus Documents
          </Button>
        </div>

        <div className="flex gap-2">
          <Popover>
            <PopoverTrigger
              render={
                <Button
                  variant="outline"
                  size="sm"
                />
              }
            >
              ⚙ Customize Columns
            </PopoverTrigger>

            <PopoverContent
              align="end"
              className="w-[240px] p-4"
            >
              <div className="space-y-4">
                <div>
                  <h4 className="font-medium">
                    Customize Columns
                  </h4>

                  <p className="text-sm text-muted-foreground">
                    Select the columns you
                    want to display.
                  </p>
                </div>

                <div className="space-y-3">
                  <ColumnCheckbox
                    label="Header"
                    checked={
                      visibleColumns.header
                    }
                    onChange={() =>
                      toggleColumn("header")
                    }
                  />

                  <ColumnCheckbox
                    label="Section Type"
                    checked={
                      visibleColumns.section_type
                    }
                    onChange={() =>
                      toggleColumn(
                        "section_type",
                      )
                    }
                  />

                  <ColumnCheckbox
                    label="Status"
                    checked={
                      visibleColumns.status
                    }
                    onChange={() =>
                      toggleColumn("status")
                    }
                  />

                  <ColumnCheckbox
                    label="Target"
                    checked={
                      visibleColumns.target
                    }
                    onChange={() =>
                      toggleColumn("target")
                    }
                  />

                  <ColumnCheckbox
                    label="Limit"
                    checked={
                      visibleColumns.limit
                    }
                    onChange={() =>
                      toggleColumn("limit")
                    }
                  />

                  <ColumnCheckbox
                    label="Reviewer"
                    checked={
                      visibleColumns.reviewer
                    }
                    onChange={() =>
                      toggleColumn("reviewer")
                    }
                  />
                </div>
              </div>
            </PopoverContent>
          </Popover>

          <Button
            variant="outline"
            size="sm"
            onClick={handleAdd}
          >
            <Plus className="h-4 w-4" />
            Add Rows
          </Button>
        </div>
      </div>

      <div className="rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-10">
                <Checkbox
                  checked={allRowsSelected}
                  onCheckedChange={
                    toggleAllRows
                  }
                />
              </TableHead>

              {visibleColumns.header && (
                <TableHead>
                  <button
                    type="button"
                    onClick={
                      handleHeaderSort
                    }
                    className="flex items-center gap-2 font-medium hover:text-primary"
                  >
                    Header

                    <span
                      className={
                        headerSort
                          ? "text-primary"
                          : "text-muted-foreground"
                      }
                    >
                      {headerSort === "asc"
                        ? "↑"
                        : headerSort ===
                            "desc"
                          ? "↓"
                          : "↕"}
                    </span>
                  </button>
                </TableHead>
              )}

              {visibleColumns.section_type && (
                <TableHead>
                  Section Type
                </TableHead>
              )}

              {visibleColumns.status && (
                <TableHead>Status</TableHead>
              )}

              {visibleColumns.target && (
                <TableHead>Target</TableHead>
              )}

              {visibleColumns.limit && (
                <TableHead>Limit</TableHead>
              )}

              {visibleColumns.reviewer && (
                <TableHead>
                  Reviewer
                </TableHead>
              )}

              <TableHead className="w-10" />
            </TableRow>
          </TableHeader>

          <TableBody>
            {loading && (
              <TableRow>
                <TableCell
                  colSpan={
                    visibleColumnCount
                  }
                  className="h-24 text-center"
                >
                  Loading...
                </TableCell>
              </TableRow>
            )}

            {!loading &&
              displayedRows.length === 0 && (
                <TableRow>
                  <TableCell
                    colSpan={
                      visibleColumnCount
                    }
                    className="h-24 text-center"
                  >
                    No data found.
                  </TableCell>
                </TableRow>
              )}

            {!loading &&
              displayedRows.map((row) => (
                <TableRow key={row.id}>
                  <TableCell>
                    <Checkbox
                      checked={selectedRows.includes(
                        row.id,
                      )}
                      onCheckedChange={() =>
                        toggleRow(row.id)
                      }
                    />
                  </TableCell>

                  {visibleColumns.header && (
                    <TableCell className="font-medium">
                      <div className="flex items-center gap-2">
                        <span className="cursor-grab text-gray-400">
                          ⋮⋮
                        </span>

                        {row.header}
                      </div>
                    </TableCell>
                  )}

                  {visibleColumns.section_type && (
                    <TableCell>
                      <Badge variant="outline">
                        {row.section_type}
                      </Badge>
                    </TableCell>
                  )}

                  {visibleColumns.status && (
                    <TableCell>
                      {getStatusBadge(
                        row.status,
                      )}
                    </TableCell>
                  )}

                  {visibleColumns.target && (
                    <TableCell>
                      {row.target}
                    </TableCell>
                  )}

                  {visibleColumns.limit && (
                    <TableCell>
                      {row.limit_value}
                    </TableCell>
                  )}

                  {visibleColumns.reviewer && (
                    <TableCell>
                      {row.reviewer ? (
                        row.reviewer
                      ) : (
                        <Select>
                          <SelectTrigger className="w-[140px]">
                            <SelectValue placeholder="Assign reviewer" />
                          </SelectTrigger>

                          <SelectContent>
                            <SelectItem value="eddie">
                              Eddie Lake
                            </SelectItem>

                            <SelectItem value="jamik">
                              Jamik Tshpulatov
                            </SelectItem>
                          </SelectContent>
                        </Select>
                      )}
                    </TableCell>
                  )}

                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger
                        render={
                          <Button
                            variant="ghost"
                            size="icon"
                          />
                        }
                      >
                        <MoreVertical className="h-4 w-4" />
                      </DropdownMenuTrigger>

                      <DropdownMenuContent
                        align="end"
                        className="flex flex-col"
                      >
                        <DropdownMenuItem
                          onClick={() =>
                            handleEdit(row)
                          }
                        >
                          <Pencil className="mr-2 h-4 w-4" />
                          Edit
                        </DropdownMenuItem>

                        <DropdownMenuItem
                          onClick={() =>
                            handleDelete(
                              row.id,
                            )
                          }
                          className="text-red-600 focus:text-red-600"
                        >
                          <Trash2 className="mr-2 h-4 w-4" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
          </TableBody>
        </Table>
      </div>

      <Dialog
        open={editDialogOpen}
        onOpenChange={setEditDialogOpen}
      >
        <DialogContent className="overflow-hidden p-0 sm:max-w-[600px]">
          <DialogHeader className="border-b bg-muted/30 px-6 py-5">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10">
                {dialogMode === "edit" ? (
                  <Pencil className="h-5 w-5 text-primary" />
                ) : (
                  <Plus className="h-5 w-5 text-primary" />
                )}
              </div>

              <div>
                <DialogTitle>
                  {dialogMode === "edit"
                    ? "Edit Section"
                    : "Add Section"}
                </DialogTitle>

                <DialogDescription className="mt-1">
                  {dialogMode === "edit"
                    ? "Update the details of this section."
                    : "Enter the details for the new section."}
                </DialogDescription>
              </div>
            </div>
          </DialogHeader>

          {editingRow && (
            <div className="grid grid-cols-1 gap-5 px-6 py-6 sm:grid-cols-2">
              <FormInput
                label="Header"
                icon={FileText}
                value={editingRow.header}
                placeholder="Enter header"
                onChange={(value) =>
                  updateEditingRow(
                    "header",
                    value,
                  )
                }
              />

              <FormInput
                label="Section Type"
                icon={Layers}
                value={
                  editingRow.section_type
                }
                placeholder="Enter section type"
                onChange={(value) =>
                  updateEditingRow(
                    "section_type",
                    value,
                  )
                }
              />

              <FormInput
                label="Status"
                icon={CircleCheck}
                value={editingRow.status}
                placeholder="Enter status"
                onChange={(value) =>
                  updateEditingRow(
                    "status",
                    value,
                  )
                }
              />

              <FormInput
                label="Target"
                icon={Target}
                value={editingRow.target}
                placeholder="Enter target"
                onChange={(value) =>
                  updateEditingRow(
                    "target",
                    value,
                  )
                }
              />

              <FormInput
                label="Limit"
                icon={Hash}
                type="number"
                value={String(
                  editingRow.limit_value,
                )}
                placeholder="Enter limit"
                onChange={(value) =>
                  updateEditingRow(
                    "limit_value",
                    value,
                  )
                }
              />

              <FormInput
                label="Reviewer"
                icon={User}
                value={editingRow.reviewer}
                placeholder="Enter reviewer"
                onChange={(value) =>
                  updateEditingRow(
                    "reviewer",
                    value,
                  )
                }
              />
            </div>
          )}

          <DialogFooter className="border-t bg-muted/20 px-6 py-4">
            <Button
              variant="outline"
              onClick={() => {
                setEditDialogOpen(false);
                setEditingRow(null);
              }}
            >
              Cancel
            </Button>

            <Button
              disabled={!editingRow}
              onClick={saveRow}
            >
              {dialogMode === "edit" ? (
                <>
                  <Pencil className="h-4 w-4" />
                  Save Changes
                </>
              ) : (
                <>
                  <Plus className="h-4 w-4" />
                  Add Section
                </>
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <div className="flex items-center justify-between">
        <div className="text-sm text-muted-foreground">
          {selectedRows.length} of {total}{" "}
          row(s) selected.
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-sm">
              Rows per page
            </span>

            <Select
              value={String(limit)}
              onValueChange={(value) => {
                setLimit(Number(value));
                setPage(1);
              }}
            >
              <SelectTrigger className="w-[70px]">
                <SelectValue />
              </SelectTrigger>

              <SelectContent>
                <SelectItem value="10">
                  10
                </SelectItem>

                <SelectItem value="20">
                  20
                </SelectItem>

                <SelectItem value="30">
                  30
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          <span className="text-sm">
            Page {page} of {totalPages}
          </span>

          <div className="flex gap-1">
            <Button
              variant="outline"
              size="icon"
              disabled={page <= 1}
              onClick={() => setPage(1)}
            >
              «
            </Button>

            <Button
              variant="outline"
              size="icon"
              disabled={page <= 1}
              onClick={() =>
                setPage((current) =>
                  Math.max(1, current - 1),
                )
              }
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>

            <Button
              variant="outline"
              size="icon"
              disabled={
                page >= totalPages
              }
              onClick={() =>
                setPage((current) =>
                  Math.min(
                    totalPages,
                    current + 1,
                  ),
                )
              }
            >
              <ChevronRight className="h-4 w-4" />
            </Button>

            <Button
              variant="outline"
              size="icon"
              disabled={
                page >= totalPages
              }
              onClick={() =>
                setPage(totalPages)
              }
            >
              »
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

interface ColumnCheckboxProps {
  label: string;
  checked: boolean;
  onChange: () => void;
}

function ColumnCheckbox({
  label,
  checked,
  onChange,
}: ColumnCheckboxProps) {
  return (
    <label className="flex cursor-pointer items-center gap-3">
      <Checkbox
        checked={checked}
        onCheckedChange={onChange}
      />

      <span className="text-sm">
        {label}
      </span>
    </label>
  );
}

interface FormInputProps {
  label: string;
  icon: React.ComponentType<{
    className?: string;
  }>;
  value: string;
  placeholder: string;
  type?: React.HTMLInputTypeAttribute;
  onChange: (value: string) => void;
}

function FormInput({
  label,
  icon: Icon,
  value,
  placeholder,
  type = "text",
  onChange,
}: FormInputProps) {
  return (
    <div className="grid gap-2">
      <label className="flex items-center gap-2 text-sm font-medium">
        <Icon className="h-4 w-4 text-muted-foreground" />
        {label}
      </label>

      <Input
        className="h-10"
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(event) =>
          onChange(event.target.value)
        }
      />
    </div>
  );
}