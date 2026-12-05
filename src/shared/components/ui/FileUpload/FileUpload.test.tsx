import { fireEvent, render, screen } from "@testing-library/react";
import { FileUpload } from "./index";

describe("FileUpload", () => {
    it("accepts a JSON file and reports the selection", () => {
        const onFileSelect = jest.fn();
        const file = new File(["{}"], "bai-hoc.json", { type: "application/json" });
        render(<FileUpload label="Tệp bài học" onFileSelect={onFileSelect} />);

        fireEvent.change(screen.getByLabelText("Tệp bài học"), {
            target: { files: [file] },
        });

        expect(onFileSelect).toHaveBeenCalledWith(file);
        expect(screen.getByText("Đã chọn: bai-hoc.json")).toBeInTheDocument();
    });

    it("rejects files that are not JSON and exposes the error", () => {
        const onFileSelect = jest.fn();
        const file = new File(["text"], "ghi-chu.txt", { type: "text/plain" });
        render(<FileUpload label="Tệp bài học" onFileSelect={onFileSelect} />);

        const input = screen.getByLabelText("Tệp bài học");
        fireEvent.change(input, { target: { files: [file] } });

        expect(onFileSelect).not.toHaveBeenCalled();
        expect(screen.getByText("Chỉ chấp nhận tệp JSON.")).toBeInTheDocument();
        expect(input).toHaveAttribute("aria-invalid", "true");
    });

    it("supports disabled and externally reported error states", () => {
        render(<FileUpload label="Tệp bài học" disabled error="Không thể đọc tệp." />);

        expect(screen.getByLabelText("Tệp bài học")).toBeDisabled();
        expect(screen.getByText("Không thể đọc tệp.")).toBeInTheDocument();
    });
});
