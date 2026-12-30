import { toast } from "sonner";

/**
 * Wraps Inertia form submit options so success/failure/validation feedback
 * surfaces as a floating toast (top-right) instead of a conventional,
 * full-width inline banner.
 */
export function withFormToast(options = {}, { successMessage, errorMessage = "Periksa kembali isian Anda." } = {}) {
    return {
        ...options,
        onSuccess: (...args) => {
            if (successMessage) toast.success(successMessage);
            options.onSuccess?.(...args);
        },
        onError: (errors) => {
            toast.error(errorMessage);
            options.onError?.(errors);
        },
    };
}
